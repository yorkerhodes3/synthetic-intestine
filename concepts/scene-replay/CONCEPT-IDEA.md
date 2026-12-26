# CONCEPT-IDEA: Scene replay

| Field | Value |
| --- | --- |
| Status | Draft for human review · research only |
| Author | AI-assisted draft from the project owner's question |
| Reviewer(s) | Not yet assigned |
| Created / last updated | 2026-12-25 / 2026-12-26 |

This is a companion to the [original concept](../../CONCEPT-IDEA.md), not a change to its approvals. It explores one [M1 desk exercise](../../BACKLOG.md#m1-one-fold-five-layers) in light of [FR-16: reproducible observations](../../SPECIFICATION.md#evidence-and-reproducibility). The [imaging-to-OR research](./RESEARCH.md) examines what would have to change when the subject, not just the viewer, moves. The workbench copies text today. No JSON protocol, importer or exporter is established here.

## 1. One-sentence pitch

Scene replay helps reviewers share the exact moment they saw in a 3D model so another computer can show it and check the readings without repeating their clicks.

## 2. The problem

“Fold 03, 20% narrower and 5% shorter” sounds precise. But in the [scripted example](../../README.md#first-minute), samples **60 and 61** both show **20.0% and 5.0%**. They are 0.05 seconds apart. The outer circumference rounds to **73.2 mm** in one and **73.3 mm** in the other.

A reviewer can re-enter a text observation by hand. A screenshot shows the arrangement but may hide which fold, layer or instant it represents. When two views disagree, it's hard to tell whether the model changed or someone simply picked a different sample.

## 3. Who it is for

| Audience | What they need | Where they encounter it |
| --- | --- | --- |
| Researcher and second reader | Compare one paused observation in fresh sessions | [Desk exercise](../../RESEARCH.md#the-desk-exercise) |
| Developer of an independent viewer or test tool | Check the same case without the original interface | A local example shared by a reviewer |
| Project owner | Decide whether this improves on text alone | [Observation review, T-054 and T-055](../../BACKLOG.md#m6-reproducible-local-release) |
| Future imaging and OR reviewers | Distinguish a prior observation from a verified current match | [Two-room thought experiment](./RESEARCH.md#7-how-to-test-the-idea) |

A robot's visualization or test software could be another **read-only** reader of the virtual scene. No robot is needed.

## 4. The idea

**Describe what was visible, not how someone got there.** A researcher pauses on a fully separated ring. A second viewer recognizes the same scene, fold and instant, shows the circular layer selected and checks the intact model's dimensions. It can report a disagreement even if the picture looks right.

One proposed snapshot, with illustrative field names:

```json
{
  "format": "scene-observation",
  "formatVersion": "0.1",
  "scene": {
    "id": "jejunum-desk", "version": "1.0",
    "kind": "scripted-illustration", "capsuleFree": true,
    "sampleRateHz": 20, "lastSample": 120, "referenceSample": 0
  },
  "observed": { "motion": "combined", "fold": "F03", "sample": 60 },
  "view": {
    "id": "outside", "labels": true, "outlineVisible": false,
    "camera": { "yawOffsetRad": 0, "pitchOffsetRad": 0, "zoom": 1 },
    "visibleLayers": ["serosa", "longitudinal", "circular", "submucosa", "mucosa"],
    "selectedLayer": "circular",
    "teardown": {
      "mode": "exploded", "shape": "ring", "separationPct": 100,
      "offsetRightMm": 0, "offsetUpMm": 0, "turnDeg": 0
    }
  },
  "expected": {
    "circumferenceMm": 73.2, "axialSpanMm": 11.4,
    "narrowingPct": 20, "shorteningPct": 5
  }
}
```

- **Identity and clock.** `formatVersion` identifies the proposed vocabulary, not the [scene version](../../src/scenes/jejunum.js). `observed` records the selections. The sample is an integer, 0–120 inclusive at 20 Hz: 60 means **3.00 s**, regardless of playback speed or display refresh rate. The clock fields must agree with the scene.
- **Same material.** `F03` names the fold at 0 mm along the reference axis. The ring spans −4 to +4 mm around the full circumference. Landmarks A and B are at −6 and +6 mm. These are reference positions, not distances in the deformed view. The [same patch](../../PLAN.md#teardown-for-deforming-materials) follows the motion; no picking by screen point or mesh index.
- **Presentation only.** `outside` means Exterior. Camera offsets are radians from that view's home pose; zoom is a ratio. Labels default to on and the outline defaults to off (`outlineVisible: false`). Record both settings independently. Full separation corresponds to [lift step 5](../../src/main.js), not five recorded clicks. Offsets in millimetres are right/up from the standard [display placement](../../src/views/viewport.js); turn is in degrees about scene up through the fold. Zero offsets still show the exploded layout.
- **Checks, not inputs.** The [teaching model](../../src/model/teaching.js) uses the intact outer circumference and the span along the axis from A to B. For each, the percentage decrease is `100 × (1 − current / sample-zero value)` at the same fold. Compare at one decimal place **after** calculation, never from rounded lengths or display gaps. `expected` cannot set the shape or override a reading. Force and strength remain unknown.

**First check, 2026-12-25.** The example parsed as JSON. In a fresh offline browser, selecting the same state through the existing controls reproduced all four readings and left the labels visible with the outline off. Sample 61 still displayed 20.0% and 5.0%, yet its circumference rounded to 73.3 mm instead of 73.2 mm. This is why the sample number matters. This check used the existing viewer, not a JSON importer or an independent implementation.

### Beyond the screen: a second room

The desk knows `F03` because it generated the material. An MRI label or ultrasound clip does not give us that identity. Reproducing a support position, matching a body surface, locating the same internal region and recognizing the same patch are [four separate claims](./RESEARCH.md#2-what-can-be-reproduced). Even without transport the last two can change.

Keep the exact scene snapshot above. For the longer-term question, try a different pair of records: **a case review request and a receipt**. The sender names authorized images, documented positioning, source versions and the question to investigate. The receiver records current evidence, timing, what it could display and whether correspondence is supported, unknown or stale. The [worked JSON exchange](./RESEARCH.md#6-two-json-messages) shows a perfect exterior match with an internal overlay withheld. A later observation can challenge the result without rewriting it.

The [device comparison](./RESEARCH.md#1-what-systems-actually-consume) distinguishes a video display, a planning application, a registered navigation system and live operator controls. Use [existing imaging and health record standards](./RESEARCH.md#4-what-already-exists) for source information. JSON describes a review, not an instruction to move equipment. The [information loop](./RESEARCH.md#5-the-information-loop) closes when the receiving team reports what was verified and what actually happened, not when a file arrives.

### Different machines, one review question

Keep the desk unchanged. A separate research tool could use [interchangeable readers](./RESEARCH.md#8-one-review-interface-for-different-machines) for different machine exports. Choose by documented capability and version, not brand alone. Preserve what the source actually recorded and have each receiving system report what it could show. Two readers might retrieve the same original frame while only one understands its spatial calibration. Neither has permission to operate equipment.

## 5. What success looks like

Proposed tests, not results:

| Signal | Target | When |
| --- | --- | --- |
| Round trip through a second reader | Re-described snapshot preserves scene, motion, fold, sample and all view settings, including both flags; all four readings match at displayed precision. No matching pixels required. | First independent replay |
| A view change stays a view change | Exploded and reassembled views at sample 61 both match untouched sample 61, not sample 60. | Same review |
| Errors are visible | Missing scene version, unknown fold, sample 121 and a false 19% expectation produce four named failures, zero false matches. | Before wider use |
| Separate research exercise | Recover a known synthetic landmark but make zero false same-patch claims when identical external poses conceal two plausible loops. | Future [two-room comparison](./RESEARCH.md#7-how-to-test-the-idea), not M1 acceptance |
| Reader substitution | Two documented encodings resolve to the same original frame and time. A preview with similar numbers cannot pass as either original. | [Offline fixture](./RESEARCH.md#a-substitution-test-using-the-same-frame), not a device integration |

## 6. Explicitly out of scope (for now)

The first replay is only for the synthetic, scripted, capsule-free desk. The two-room extension is a research proposal, not an approved implementation. No physical commands, hardware connection, clinical use, experiments or physiological predictions. No executable content, recorded gestures, network service or pixel-perfect rendering. A phone's full-screen framing is local presentation, not a new sample or a request to put another device in full screen.

## 7. Constraints and realities

**JSON is a description, not the model.** A reader needs a local, matching scene catalog with stable IDs, geometry and scripted samples or equivalent rules, landmark definitions, view conventions and evidence labels. It also needs a way to map those meanings to its own viewer or checks. A reader without the scene can inspect the record but cannot claim reproduction.

**Three different checks:**

1. **Format:** [JSON, RFC 8259 §4](https://www.rfc-editor.org/rfc/rfc8259.html#section-4) describes objects, not anatomy. Avoid duplicate keys and reliance on key order. [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12/json-schema-validation#section-6) could check required fields, booleans, allowed names and integer bounds. It cannot establish that a local scene matches.
2. **Meaning:** An unsupported version, missing patch, hidden selected layer or impossible teardown makes the snapshot unavailable. Name the field; no nearest fold, clamping, silent upgrade or partial replacement of the last valid view.
3. **Agreement:** A valid scene can still disagree with `expected`. Report expected and actual values with units. An unavailable reading is not zero or a pass.

Time and budget are unassigned. A first review needs someone familiar with the scene and someone who can interpret it independently. Keep examples local, synthetic and free of personal data.

## 8. Alternatives considered

| Option | Useful for | Limit |
| --- | --- | --- |
| Current text or still | Person-to-person review | Keep it if manual reproduction is enough. |
| [Khronos glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#motivation) | Sharing meshes, cameras and animation if another viewer lacks assets | Does not by itself define fold identity, the reference sample or the reading checks. |
| Optional future sequence of viewing intentions | Comparing named checkpoints, e.g. exploded at 60, intact at 61 | Separate from one snapshot. [JSON Patch, RFC 6902 §3](https://www.rfc-editor.org/rfc/rfc6902.html#section-3) expresses ordered edits against a starting document, not why those observations matter. Two complete snapshots may suffice. |

## 9. Open questions

- [ ] Which independent reader would try this first, and what does it lack after reading the example?
- [ ] Which changes to motion, landmark placement or camera defaults require a new scene version?
- [ ] Would a small reference sample set be enough for independent checks, or is portable geometry needed?
- [ ] Is there a comparison that two snapshots cannot explain?
- [ ] What independent observation could distinguish the same jejunal patch from a similar adjacent loop after motion or transfer?
- [ ] Which specific receiving application and version can report exactly what it accepted, displayed or rejected?

## 10. Assumptions

- **High risk:** Two readers can identify the same material and reproduce the calculations independently. If not, narrow the claim to a bookmark for one viewer.
- **High risk for physical correspondence:** A reproducible external setup may tell us little about a local region. If evidence is insufficient, preserve separate images and an explicit unknown rather than a fused view.
- **Moderate risk:** Matching logical state matters more than matching the image. If placement itself is disputed, retain a reference still alongside the observation.
- **Moderate risk:** Structured data saves review time. If text works just as well, keep the simpler handoff.

## Reviewer sign-off

Human review is pending. Do not proceed to a separate specification on the strength of this draft.

- [ ] The problem is real and stated independently of the solution.
- [ ] The audience is specific.
- [ ] Success criteria are measurable.
- [ ] The exclusions meaningfully limit the first use.
- [ ] Risky assumptions are identified.
- [ ] Open questions are captured.

**Reviewer / date:** Pending · **Verdict:** Pending · **Reviewer notes:** —
