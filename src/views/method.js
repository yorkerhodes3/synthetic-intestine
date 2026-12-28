import receipt from '../../review/usage-data.json' with { type: 'json' };
import { sourceGroups } from '../scenes/sources.js';

const byId = id => document.getElementById(id);

export function createMethod(pause) {
  const desk = document.querySelector('.desk');
  const tools = document.querySelector('.mast nav');
  const page = byId('method');
  const open = byId('method-link');
  const back = byId('method-back');
  const links = [...page.querySelectorAll('.method-bar nav a')];
  const citations = page.querySelectorAll('#evidence a[href^="?view=method#"]');
  const deskTitle = document.title;
  let sourceTarget;

  function showPage() {
    const reading = new URLSearchParams(location.search).get('view') === 'method';
    if (!reading && page.hidden) return;
    const entering = page.hidden;
    page.hidden = back.hidden = !reading;
    desk.hidden = tools.hidden = reading;
    if (reading) {
      pause();
      document.querySelector('dialog[open]')?.close();
      const current = links.find(link => link.hash === location.hash) ?? links[0];
      for (const link of links) {
        byId(link.hash.slice(1)).hidden = link !== current;
        if (link === current) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
      byId('evidence-mode').textContent = byId('mode-label').textContent;
      if (current.hash === '#ai-usage' && !byId('usage-glance').childElementCount) renderReceipt();
      document.title = `${current.textContent} · Method · Synthetic Intestine`;
      if (current.hash === '#evidence') {
        sourceTarget ??= createSourceLibrary();
        const target = sourceTarget(location.hash);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView();
          return;
        }
      }
      (entering ? byId('method-title') : current).focus({ preventScroll: true });
    } else {
      document.title = deskTitle;
      open.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }

  // Keep the live desk in this document. Switching chapters shouldn't add
  // extra Back presses between the reader and the paused inspection.
  for (const link of [open, back, ...links, ...citations]) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link === back && history.state?.fromWorkbench) return history.back();
      if (link === open) {
        back.href = location.href;
        history.pushState({ fromWorkbench: true }, '', link.href);
      } else {
        history.replaceState(history.state, '', link.href);
      }
      showPage();
    };
  }
  window.addEventListener('popstate', showPage);
  showPage();
}

const { totals, coverage, days, models, rate_groups: rates, resources } = receipt;
const channels = { input: 'Fresh input', cache_read: 'Cache reads', cache_write: 'Cache writes', output: 'Output' };
const number = (n, places = 0) => n.toLocaleString('en-US', { minimumFractionDigits: places, maximumFractionDigits: places });
const money = (nano, places = 2) => `$${number(nano / totals.nano_per_credit * totals.usd_per_credit, places)}`;
const percent = (n, total) => n > 0 && n / total < .001 ? '<0.1%' : `${number(n / total * 100, 1)}%`;
const day = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const commitUrl = sha => `https://github.com/${receipt.repository}/commit/${sha}`;

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function createSourceLibrary() {
  const search = byId('source-search');
  const clear = byId('clear-sources');
  const expand = byId('expand-sources');
  const status = byId('source-count');
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'");
  const topics = sourceGroups.map(group => {
    const details = document.createElement('details');
    details.id = `sources-${group.id}`;
    const summary = element('summary', group.title);
    const count = document.createElement('span');
    summary.append(count);
    const list = document.createElement('ul');
    const rows = group.entries.map(({ title, note, links }) => {
      const item = document.createElement('li');
      const refs = document.createElement('div');
      refs.className = 'citations';
      for (const [label, url] of links) {
        const link = element('a', label);
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `${label} · ${title}`);
        refs.append(link);
      }
      item.append(element('h4', title), element('p', note), refs);
      list.append(item);
      const text = normalize([group.title, group.intro, title, note, ...links.flat()].join(' '));
      return { item, text, links: links.length };
    });
    details.append(summary, element('p', group.intro), list);
    byId('source-topics').append(details);
    return { details, summary, count, rows };
  });
  const total = topics.reduce((sum, topic) => sum + topic.rows.length, 0);
  byId('source-total').textContent = total;

  const expanded = () => topics.every(({ details }) => details.hidden || details.open);
  function updateExpand() {
    expand.textContent = expanded() ? 'Collapse all' : 'Expand all';
  }
  function revealResults() {
    // The search bar stays visible even when the first matching topic is far above it.
    if (status.getBoundingClientRect().top < search.parentElement.getBoundingClientRect().bottom) {
      status.scrollIntoView();
    }
  }
  for (const { details } of topics) details.ontoggle = updateExpand;
  expand.onclick = () => {
    const open = !expanded();
    for (const { details } of topics) details.open = open && !details.hidden;
    revealResults();
  };

  function filter() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0, destinations = 0;
    for (const { details, rows, count } of topics) {
      let visible = 0;
      for (const row of rows) {
        row.item.hidden = !words.every(word => row.text.includes(word));
        if (row.item.hidden) continue;
        visible++;
        destinations += row.links;
      }
      count.textContent = visible;
      matches += visible;
      details.hidden = !visible;
      details.open = visible > 0 && words.length > 0;
    }
    clear.hidden = !search.value;
    expand.hidden = !matches;
    status.textContent = matches
      ? `${matches} of ${total} entries · ${destinations} ${destinations === 1 ? 'link' : 'links'}`
      : 'No matching sources. Try a different term or clear the search.';
    updateExpand();
  }
  search.oninput = () => {
    filter();
    revealResults();
  };
  clear.onclick = () => {
    search.value = '';
    filter();
    search.focus();
    revealResults();
  };
  search.onkeydown = event => {
    if (event.key === 'Escape' && search.value) {
      event.preventDefault();
      event.stopPropagation();
      clear.click();
    }
  };
  filter();

  return hash => {
    if (!hash.startsWith('#sources')) return;
    search.value = '';
    filter();
    const topic = topics.find(({ details }) => hash === `#${details.id}`);
    if (!topic) return byId('sources-title');
    topic.details.open = true;
    return topic.summary;
  };
}

function table(id, caption, headings, rows) {
  const grid = document.createElement('table');
  grid.createCaption().textContent = caption;
  const heading = grid.createTHead().insertRow();
  for (const label of headings) heading.append(element('th', label));
  const body = grid.createTBody();
  for (const [label, ...cells] of rows) {
    const row = body.insertRow();
    const key = document.createElement('th');
    key.scope = 'row';
    key.append(label);
    row.append(key);
    for (const [index, value] of cells.entries()) {
      const cell = row.insertCell();
      cell.dataset.label = headings[index + 1];
      cell.append(value);
    }
  }
  const scroller = byId(id);
  scroller.className = 'receipt-table';
  scroller.append(grid);
}

function renderReceipt() {
  const release = byId('usage-release');
  release.href = commitUrl(receipt.release);
  release.textContent = receipt.release.slice(0, 7);
  byId('usage-calc').href = `https://github.com/Ethical-Tech-CoLab/usage-calc/tree/${receipt.usage_calc_revision}`;
  const data = new Blob([JSON.stringify(receipt, null, 2) + '\n'], { type: 'application/json' });
  byId('usage-download').href = URL.createObjectURL(data);

  const mix = Object.keys(channels).map(key => ({
    key,
    tokens: rates.reduce((sum, row) => sum + row.tokens[key], 0),
    nano: rates.reduce((sum, row) => sum + row.tokens[key] * row.nano_per_token[key], 0),
  }));
  const reads = mix.find(row => row.key === 'cache_read');
  const readShare = percent(reads.tokens, totals.priced_tokens);
  const hours = ms => `${number(ms / 3600000, 2)} h`;
  const first = days[0], last = days.at(-1);
  const cards = [
    ['List-price value', money(totals.nano_aiu), `${number(totals.nano_aiu / totals.nano_per_credit, 2)} AI credits. Not an invoice.`],
    ['Model requests', number(totals.requests), `Across ${coverage.turns} turns with recorded usage.`],
    ['Models used', models.length, `${coverage.sessions} local Copilot ${coverage.sessions === 1 ? 'session' : 'sessions'}.`],
    ['Priced tokens', `${number(totals.priced_tokens / 1e6, 2)}M`, `${readShare} were cache reads.`],
    ['First recorded day', day(first.day), `${first.requests} requests that day.`],
    ['Last recorded day', day(last.day), `${last.requests} requests that day.`],
    ['Model request time', hours(totals.request_ms), 'Summed durations, not human hours.'],
    ['Release commits', receipt.commits, `${receipt.tracked_files} tracked files at release.`],
  ];
  for (const [label, value, detail] of cards) {
    const card = document.createElement('div');
    card.append(element('dt', label), element('dd', value), element('dd', detail));
    byId('usage-glance').append(card);
  }
  const stamp = iso => new Date(iso).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York',
  });
  const start = receipt.from_utc, stop = receipt.until_utc_exclusive;
  byId('usage-window').textContent = `${stamp(start)} to just before ${stamp(stop)} US Eastern. Activity on ${days.length} of ${coverage.calendar_days} calendar days. Includes publication checks, not this receipt.`;

  byId('usage-traffic').textContent = `The models processed ${number(totals.priced_tokens)} priced tokens. Repeated context counts as traffic, not new writing.`;
  table('usage-models', 'Development requests by model', ['Model', 'Requests', 'Tokens', 'USD equivalent', 'Minutes', 'Effort counts'],
    models.map(row => [row.model, row.requests, number(row.tokens), money(row.nano_aiu, 4), number(row.duration_ms / 60000, 2),
      Object.entries(row.efforts).map(([label, count]) => `${count} ${label}`).join(', ')]));

  byId('usage-cache').textContent = `Cache reads account for ${readShare} of tokens but ${percent(reads.nano, totals.nano_aiu)} of list-price value.`;
  for (const [label, field, total] of [['Token volume', 'tokens', totals.priced_tokens], ['List-price value', 'nano', totals.nano_aiu]]) {
    const bar = document.createElement('div');
    bar.className = 'traffic-bar';
    bar.setAttribute('aria-hidden', 'true');
    for (const row of mix) {
      const part = document.createElement('span');
      part.dataset.channel = row.key;
      part.style.width = `${100 * row[field] / total}%`;
      bar.append(part);
    }
    byId('usage-bars').append(element('strong', label), bar);
  }
  table('usage-channels', 'Priced channels', ['Channel', 'Tokens', 'USD equiv.', 'Value share'], mix.map(row => {
    const label = element('span', channels[row.key]);
    label.dataset.channel = row.key;
    return [label, number(row.tokens), money(row.nano, 4), percent(row.nano, totals.nano_aiu)];
  }));
  table('usage-rates', 'USD equivalent per million tokens, by recorded rate', ['Model', 'Requests', ...Object.values(channels)],
    rates.map(row => [row.model, row.requests, ...Object.keys(channels).map(key => money(row.nano_per_token[key] * 1e6, 4))]));
  byId('usage-reasoning').textContent = `${coverage.reasoning_rows} requests reported ${number(totals.reasoning_tokens)} reasoning tokens. These are a diagnostic, not a fifth charge.`;

  table('usage-days', 'Recorded completions by local day', ['Day', 'Requests', 'Tokens', 'USD equiv.', 'USD / request', 'Commits'],
    days.map(row => {
      const commits = document.createElement('span');
      for (const sha of row.commits) {
        const link = element('a', sha.slice(0, 7));
        link.href = commitUrl(sha);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        commits.append(link, ' ');
      }
      return [day(row.day), row.requests, number(row.tokens), money(row.nano_aiu), money(row.nano_aiu / row.requests), row.commits.length ? commits : '—'];
    }));
  byId('usage-time').textContent = `Request durations add to ${hours(totals.request_ms)}. Counting overlaps only once, at least one request was in flight for ${hours(totals.in_flight_ms)}. Neither figure measures human work.`;
  table('usage-initiators', 'Request initiators', ['Initiator', 'Requests', 'Tokens', 'USD equivalent'],
    receipt.initiators.map(row => [row.initiator, row.requests, number(row.tokens), money(row.nano_aiu, 4)]));

  const { source } = resources;
  byId('resource-study').href = source.url;
  byId('resource-report').href = source.report_url;
  byId('usage-proxy').textContent = `Usage Calc treats each of the ${resources.requests} Copilot requests as one query in OpenAI's July 2026 study of ChatGPT and Codex. A study query can include many steps. The same rates apply to all models here, regardless of provider.`;
  function estimate(value, rate, unit) {
    const result = element('span', value);
    result.append(element('small', `${rate} ${unit}/query`));
    return result;
  }
  table('usage-scenarios', 'Estimated totals for the recorded requests',
    ['Per-query statistic', 'Electricity (kWh)', 'Data center water (L)', 'US power-generation water (L)'],
    resources.scenarios.map(row => [row.label,
      estimate(row.electricity_kwh, row.electricity_wh_per_query, 'Wh'),
      estimate(row.data_center_water_l, row.data_center_water_ml_per_query, 'mL'),
      estimate(row.electricity_water_l_us, row.electricity_water_ml_per_query_us, 'mL')]));
  const power = receipt.electricity_comparison;
  byId('electricity-study').href = power.source;
  table('usage-electricity', 'Alternative electricity scenarios', ['Scenario', 'Wh / request', 'Total kWh'],
    power.scenarios.map(row => [row.scenario, row.wh_per_request, row.kwh]));
  byId('usage-scope').textContent = `We matched the repository or exact checkout folder in one local Copilot store and counted completions in the window above. Turns without usage records: ${coverage.turns_without_usage}. Missing activity is not priced.`;
  byId('usage-price').textContent = `Usage Calc checked each request's token counts and channel rates against its recorded charge. The total was ${number(totals.nano_aiu)} nano-AIU. We treat one billion nano-AIU as one AI credit, worth one US cent at list price. We round only for display. Subscription allowances and actual payments are unknown.`;
}
