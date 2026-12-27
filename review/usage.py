"""Build the public development receipt from one authorized, read-only Copilot ledger."""
import argparse
from collections import Counter
from contextlib import closing
from datetime import timedelta, timezone
import json
from pathlib import Path
import sqlite3
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "yorkerhodes3/synthetic-intestine"
RELEASE = "e164344ae2e0f9b82ef281bd7300ab62d6f22edf"
USAGE_CALC = "0bba3cb28e3e581cc8467443a47ac40515c111c0"
START = "2026-12-23T05:00:00.000Z"
STOP = "2026-12-27T19:15:00.000Z"  # After publication checks, before work on Method.
EASTERN = timezone(timedelta(hours=-5))  # This December window is entirely in EST.


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], text=True).strip()


def collect(db):
    from usagecalc.store import load_events

    # Scope the rows before strict pricing. Neither chat text nor a copy of the
    # machine-wide database is needed to reconcile this release.
    with closing(sqlite3.connect(":memory:", uri=True)) as con:
        con.row_factory = sqlite3.Row
        con.execute("ATTACH DATABASE ? AS ledger", (db.resolve().as_uri() + "?mode=ro",))
        con.execute("BEGIN")
        con.execute("""CREATE TABLE project AS SELECT id FROM ledger.sessions
            WHERE lower(repository) = ? OR lower(rtrim(replace(cwd, char(92), '/'), '/')) = ?""",
                    (REPOSITORY, ROOT.as_posix().lower()))
        con.execute("""CREATE TABLE assistant_usage_events AS SELECT * FROM ledger.assistant_usage_events
            WHERE session_id IN (SELECT id FROM project) AND created_at >= ? AND created_at < ?""", (START, STOP))
        missing = con.execute("""SELECT count(*) FROM ledger.turns t
            WHERE session_id IN (SELECT id FROM project) AND timestamp >= ? AND timestamp < ?
            AND NOT EXISTS (SELECT 1 FROM assistant_usage_events e
                WHERE e.session_id = t.session_id AND e.turn_index = t.turn_index)""", (START, STOP)).fetchone()[0]
        check = con.execute("""SELECT count(*) AS requests, count(DISTINCT id) AS ids,
            count(total_nano_aiu) AS charges, sum(total_nano_aiu) AS nano,
            sum(input_tokens + output_tokens) AS tokens, count(reasoning_tokens) AS diagnostics
            FROM assistant_usage_events""").fetchone()
        if not (0 < check["requests"] == check["ids"] == check["charges"]):
            raise ValueError("Expected unique, priced requests in the project window.")
        events = []
        sessions = con.execute("SELECT DISTINCT session_id FROM assistant_usage_events ORDER BY session_id").fetchall()
        for (session,) in sessions:
            for event in load_events(con, session, strict=True):
                if not event["model"] or event["turn"] is None or event["duration_ms"] <= 0:
                    raise ValueError("Missing model, turn or request duration.")
                event["turn"] = (session, event["turn"])
                events.append(event)
    return events, check, {"sessions": len(sessions), "turns": len({e["turn"] for e in events}),
                           "turns_without_usage": missing, "reasoning_rows": check["diagnostics"]}


def receipt(db):
    from usagecalc.energy import energy, resource_consumption
    from usagecalc.intervals import busy_union
    from usagecalc.metrics import CHANNELS, group
    from usagecalc.store import NANO_PER_AIU, parse_ts, usd

    events, check, coverage = collect(db)
    first = parse_ts(START).astimezone(EASTERN).date()
    last = (parse_ts(STOP) - timedelta(microseconds=1)).astimezone(EASTERN).date()
    coverage["calendar_days"] = (last - first).days + 1
    rates = {}
    for event in events:
        event["day"] = parse_ts(event["at"]).astimezone(EASTERN).date().isoformat()
        channels = event["chans"]
        if set(channels) != set(CHANNELS):
            raise ValueError("Unexpected token channels; review the receipt format.")
        prices = {key: channels[key]["price_nano_per_token"] for key in CHANNELS}
        row = rates.setdefault((event["model"], *prices.values()), {
            "model": event["model"], "requests": 0, "nano_per_token": prices, "tokens": Counter(),
        })
        row["requests"] += 1
        row["tokens"].update({key: channels[key]["tokens"] for key in CHANNELS})

    nano = sum(row["tokens"][k] * row["nano_per_token"][k] for row in rates.values() for k in CHANNELS)
    tokens = sum(sum(row["tokens"].values()) for row in rates.values())
    if nano != check["nano"] or tokens != check["tokens"]:
        raise ValueError("Priced channels disagree with the recorded charge or input plus output.")

    def grouped(key):
        return [{key: row[key], "requests": row["requests"], "nano_aiu": row["nano_aiu"],
                 "tokens": sum(row[k] for k in CHANNELS), "duration_ms": row["duration_ms"]}
                for row in group(events, key, key)]

    models = grouped("model")
    for row in models:
        row["efforts"] = Counter(e["effort"] or "unreported" for e in events if e["model"] == row["model"])
    days = sorted(grouped("day"), key=lambda row: row["day"])
    commits = git(ROOT, "log", "--reverse", "--format=%H %cI", RELEASE).splitlines()
    for row in days:
        row["commits"] = [sha for sha, at in (line.split() for line in commits)
                          if parse_ts(at).astimezone(EASTERN).date().isoformat() == row["day"]]
    resources = resource_consumption(models)
    power = energy(len(events))
    return {
        "repository": REPOSITORY, "release": RELEASE, "usage_calc_revision": USAGE_CALC,
        "from_utc": START, "until_utc_exclusive": STOP, "provider": "copilot", "record_unit": "model_request",
        "coverage": coverage, "commits": len(commits),
        "tracked_files": len(git(ROOT, "ls-tree", "-r", "--name-only", RELEASE).splitlines()),
        "totals": {"requests": len(events), "priced_tokens": tokens, "nano_aiu": nano,
                   "nano_per_credit": NANO_PER_AIU, "usd_per_credit": usd(NANO_PER_AIU),
                   "reasoning_tokens": sum(e["reasoning"] for e in events),
                   "request_ms": sum(e["duration_ms"] for e in events),
                   "in_flight_ms": round(busy_union(events)[0] * 1000)},
        "models": models, "rate_groups": list(rates.values()), "days": days, "initiators": grouped("initiator"),
        "resources": {k: resources[k] for k in ("measured", "requests", "source", "scenarios", "providers")},
        "electricity_comparison": {"measured": power["measured"], "source": power["source"]["url"],
                                   "scenarios": power["scenarios"]},
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--usage-calc", type=Path, required=True, help=f"CoLab checkout at {USAGE_CALC}")
    parser.add_argument("--ledger", type=Path, required=True, help="Local Copilot session store (read only)")
    parser.add_argument("--check", action="store_true", help="Verify without replacing the aggregate file")
    args = parser.parse_args()
    if git(args.usage_calc, "rev-parse", "HEAD") != USAGE_CALC:
        parser.error("Use the pinned Usage Calc checkout.")
    sys.path.insert(0, str(args.usage_calc.resolve()))
    data = receipt(args.ledger)
    target = ROOT / "review" / "usage-data.json"
    if args.check:
        if json.loads(target.read_text(encoding="utf-8")) != data:
            raise ValueError("The published aggregates differ from this ledger.")
    else:
        target.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Reconciled {data['totals']['requests']} requests at {data['totals']['nano_aiu']} nano-AIU.")
