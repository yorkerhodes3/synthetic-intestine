# PLAN: Synthetic Intestine

| Field | Value |
| --- | --- |
| Status | Approved v1 baseline · [research addendum](#research-addendum) approved 2026-12-26 |
| Spec version | [0.2.0, approved for planning](./SPECIFICATION.md) |
| Author | Project owner, with AI drafting assistance |
| Reviewer(s) | Project owner; [M0 advisory reviews](./BACKLOG.md#review-handoff) and [M1 human summaries](./BACKLOG.md#t-020-teaching-comparison) recorded |
| Last updated | 2026-12-26 |
| Companion | [BACKLOG.md](./BACKLOG.md) · [Concept](./CONCEPT-IDEA.md) · [Research and evidence limits](./RESEARCH.md) |

## 1. Approach in one paragraph

Start with one fold, not a whole moving abdomen. At a desktop, a researcher should be able to pause a contraction, peel back the wall, lift out a ring, separate the two muscle layers and reassemble the ring one frame later. First use a clearly labeled illustration to test whether this teaches more than an annotated still. Then use calculated motion to test the distinction between muscle activation, stretch and contact. Add a passive capsule and two material balances only after the capsule-free checks pass. Use a separate, closed-device replay to teach what an observer cannot infer. The deliverable is a reproducible observation, not a prediction about a person.

## 2. Technical decisions

Decisions for v1, not installed dependencies. Assume an existing desktop, no paid services and no live data feed. Staffing, hours per week and deadlines are unconfirmed.

| # | Decision | Chosen option | Why | Alternative rejected |
| --- | --- | --- | --- | --- |
| D-01 | Delivery | Static browser application served on loopback from a local build | Exercises work without internet access; no publishing step or new account | Public hosting by default, or a native installer |
| D-02 | Interface | JavaScript modules, native HTML controls, SVG traces and Three.js, bundled locally with Vite | One scene needs 3D picking and movable parts; ordinary controls and tables remain keyboard accessible | A game engine or a separate UI framework for a single desk |
| D-03 | Anatomy | Original schematic map and a generated, folded, five-layer jejunal segment | Each patch keeps an identity through motion, cutaways and reassembly | Treating an atlas mesh as living tissue or requiring licensed imagery |
| D-04 | Mechanics | Deterministic, reduced model of linked deformable rings, fluid pockets and one freely carried solid in Case A | Small enough to check equilibrium, contact and conservation before adding detail | Prescribed capsule paths, constant wall stiffness as ground truth, or full-organ 3D fluid and tissue simulation |
| D-05 | Run data | Versioned local scene and evidence records; calculate supplied comparisons once per session and replay the samples | Scrubbing time never reintegrates the model. Copies identify exactly what to replay. | A remote solver, arbitrary uploads or a database |
| D-06 | Access | Read-only supplied references; session-only runs and reviewer choices; explicit text copy | No identities, accounts, analytics or patient records needed | Sign-in, cloud saves and device links |
| D-07 | Verification | Node's test runner for model checks, Playwright for browser behavior, people for interpretation | A passing equation, a usable view and a correct explanation require different evidence | Screenshot approval alone |

## 3. Architecture

```text
Versioned scene + evidence -> input checks -> calculation -> numerical checks --+
Scripted teaching scenes -----------------------------> visibility rules ------+
                                                                               |
                                                          shared time + patch <+
                                                             /      |      \
Teardown controls (display only) ----------------> anatomy views   traces   observation
```

Only checked samples reach the numerical displays. Scripted scenes supply visible teaching states, never measured loads. Invalid intervals carry their reason instead of a plausible-looking result.

| Component | Responsibility and boundary |
| --- | --- |
| Scene catalog | Name the segment, reference state, units, initial contents, restraint, observation window and one allowed change per pair. Each quantity links to a source and conditions, an assumption, a calculation, a scripted illustration or an explicit unknown. |
| Mechanics and transport | Represent circumferential and axial stretch separately. Passive resistance and active muscle stress act on the same wall. Folds affect clearance. Fluid pressure and contact move the wall and capsule in return. Track water and a hypothetical neutral tracer separately. Layer drawings do not imply five independently measured material laws. |
| Timeline and views | Address a material patch by stable landmarks, not a screen position. Outside, lumen, lengthwise, cross-section and traces share one sample. The [teardown](./SPECIFICATION.md#reversible-anatomy-teardown) moves display pieces relative to that patch. Transformations never feed back into geometry used for measurements. |
| Review and record | Apply Case B visibility restrictions before rendering labels, controls or copied text. Record scene version, comparison, time, patch, view and teardown settings, evidence and uncertainty. Another reader uses the same controls in a fresh session. |

Keep pressure, net force and summed compressive load distinct. Test the [intact-wall assumptions](./RESEARCH.md#3-wall-mechanics) against controlled examples. Case B uses the [four interpretation exercises](./RESEARCH.md#active-capsule-replay-check) only. No deployment, tissue-failure or clinical efficacy calculation belongs in the workbench.

### Teardown for deforming materials

**Keep the inspection controls. Change what counts as a part.** The [Lenovo viewer](https://github.com/yorkerhodes3/teardown-3D/blob/1070330952525a66ef45d903268a05d515498b41/sims/lenovo-shared/live.js#L1) lets a user pick a part in the scene or list, focus on it and scrub the teardown. Its [rack model](https://github.com/yorkerhodes3/teardown-3D/blob/1070330952525a66ef45d903268a05d515498b41/sims/lenovo-shared/model.js#L270) moves a part from a fixed position relative to its parent. A fold has no fixed home position: the same patch may be shorter, narrower and facing a different direction one frame later.

| Keep from Teardown 3D | What the material model must supply |
| --- | --- |
| Select a part or its label, isolate it and inspect its neighbors | A versioned catalog of regions, layers, boundaries and landmarks with stable IDs, units and evidence. A cutout refers to a region of the original material, not a new physical object. |
| Step, scrub, pause and replay | Two independent controls: **sample time** selects the physical shape and readings; **teardown stage** only changes how that sample is displayed. The same sample drives every view. |
| Lift, separate, label and reassemble | A correspondence from each selected patch in the reference shape to its surface and local directions at each sample. Add peeling by keeping one edge attached to that moving surface. Reassembly removes display offsets, not elapsed time. |
| Inspect a readout or highlight | Read values from the intact sample. Show units, provenance and gaps. A gap between displayed layers is not a measured separation. If correspondence is lost, mark the patch unavailable rather than jumping to its nearest neighbor. |

For example, identify a patch by layer and its position **along and around the reference tube**, not by where it is on screen. At each time, look up that patch's deformed shape, then apply the inspection offset only to the displayed copy. A rigid part needs only its pose; soft tissue also needs the changing shape within the patch. The [shared frame runtime](https://github.com/yorkerhodes3/teardown-3D/blob/1070330952525a66ef45d903268a05d515498b41/sims/kit/runtime.js#L59) is a candidate for reuse, not a tissue simulator or a confirmed drop-in dependency.

**First proof, within M1:** select one fold, lift a ring, separate the muscle layers, advance a frame, then reassemble. Compare against an untouched view at that same frame: patch, landmarks, dimensions and readings must agree. Rewind and repeat with the longitudinal window. M3 and M4 repeat the check with loads and balances. This proves the view is reversible, not that the material law is correct.

**Reuse test, outside v1:** supply a bending leaf instead of a tube. Keep selection, camera, time, labels and reassembly unchanged; replace the layer catalog, reference shape, deformation samples, supported cutout shapes and evidence. A leaf need not offer a ring. If the viewer needs to know what a jejunum is, the separation is incomplete. Reuse the inspection behavior, not tissue coefficients or validation claims. Start with the one segment; defer a shared library until a second material demonstrates the need. Check [license notices](https://github.com/yorkerhodes3/teardown-3D/blob/1070330952525a66ef45d903268a05d515498b41/LICENSE) before adapting any code.

## 4. Repository layout

Proposed after approval. Keep the five project documents and supplied PDF at the root; include only cleared runtime materials in the build.

```text
CONCEPT-IDEA.md   RESEARCH.md   SPECIFICATION.md   PLAN.md   BACKLOG.md
GI-anatomical-data-sources.pdf  supplied source, local only
M0-REVIEW.pdf   M1-REVIEW.pdf  blank review materials; completed copies stay outside the project
README.md                      local launch, review and recovery instructions
index.html                     workbench entry
package.json  package-lock.json
src/
  scenes/                      versioned cases, labels, evidence and rights
  model/                       runs, samples, balances and validity checks
  views/                       anatomy, teardown, plots and text equivalents
  review/                      visibility, responses and observation records
tests/                         reference cases, numerical and browser checks
dist/                          generated local release, not source
```

## 5. Milestones

Each demonstration takes less than a minute. A demo is a review aid, not a substitute for the acceptance checks. Targets are cumulative buffered effort, not dates.

| # | Milestone and demonstration | Covers | Target |
| --- | --- | --- | --- |
| M0 | **Local delivery.** Open the built page, locate the proximal jejunum on the three-region map and inspect one assumption offline. | US-01, US-06 · FR-01, FR-15 first slice | 18 h |
| M1 | **Take apart one fold.** Pause the illustration, peel, lift and separate a ring, advance a frame and reassemble without changing the readings. | US-01, US-02, US-07 · FR-01 through FR-04, FR-18 through FR-21 | 81 h |
| M2 | **Explain a contraction.** Compare two capsule-free runs under the same load. Change only compliance, then demonstrate rejection of a second change. | US-02, US-06 · FR-04 through FR-06, FR-15, FR-17 | 129 h |
| M3 | **Distinguish load from travel.** Show a stationary passive capsule bearing opposing loads, then compare traveling and mixing patterns. | US-03 · FR-07 through FR-09 | 174 h |
| M4 | **Follow the material.** Show concentration rising with zero tracer transfer, then the same final concentration as the initial one despite transfer. | US-04 · FR-10 through FR-12, FR-17 | 210 h |
| M5 | **Interpret the enclosed-device replay.** Compare two views of a hidden fold and explain why the correct answer is unknown. | US-05 · FR-13, FR-14 | 234 h |
| M6 | **Reproduce the observation.** A second reader reconstructs an exploded view at the recorded frame, including uncertainty and invalid intervals. | US-06 · FR-15 through FR-17; all seven stories and [v1 checks](./SPECIFICATION.md#11-definition-of-done-for-the-whole-v1) | 270 h |

## 6. Sequence and dependencies

**2026-12-24 update:** The owner authorized starting the local illustration with the [two AI advisory notes and source exclusions](./BACKLOG.md#review-handoff). These supersede the original M0 outreach schedule below, not the later human teaching checks. No paid services, firm weekly capacity or publication assumed.

**2026-12-26 checkpoint:** Both [M1 reviewer summaries](./BACKLOG.md#t-020-teaching-comparison) confirmed narrowing and shortening. The owner chose to continue to M2. Keep the [matched M1 packet](./M1-REVIEW.pdf) and original illustration for T-060: the added benefit over a still has not been established. The original dates below are not commitments.

| Proposed check-in, not a commitment | Responsible role | Dependency and response if missing |
| --- | --- | --- |
| 2026-12-30 | Project owner | Nominate two reviewers and check availability of the missing GI simulation report. Missing report means unsupported inputs stay hypothetical, not that the desk exercise stops. |
| 2027-01-06 | Nominated reviewers | Return the two independent evidence notes. Without both, keep the review open and name a new check-in. |
| 2027-01-08 | Project owner | Confirm reviewer roles, capacity, review desktop and spending limit; book the M1 and M6 reviews. If capacity is insufficient, record a separate forecast or scope decision without changing the baseline. |

M0 establishes a reproducible local build. M1 establishes patch identity and separates inspection from physics. M2 replaces the teaching animation for numerical cases with checked wall samples. M3 depends on those samples for two-way contact; M4 needs the evolving fluid gaps and inventories. M5 needs the M1 views and M2 validity handling, **not** a transport calculation; it can move earlier if contact work stalls. M6 requires both branches. No account or external data purchase is on the critical path.

| After | Work that can overlap | Rejoin at |
| --- | --- | --- |
| T-008 establishes patch IDs | T-009 layer geometry and T-010 teaching replay | T-011 synchronized views |
| T-012 establishes view controls | T-013 peel and T-014 through T-017 lift, move and separate | T-018 current-frame reassembly |
| T-023 checks passive response | T-024 muscle inputs and T-025 fluid pockets | T-026 coupled motion |
| T-030 checks the numerical reference | M3 then M4 on one track; M5 closed-device scenes on another | T-054 observation record |

Each track needs someone or an assistant available to work independently. Agree on patch IDs, sample units and a shared example before branching. Count integration and rework even if both tracks finish early.

## 7. Environments and deployment

| Environment | Proposed URL | Deployed from | Who can deploy |
| --- | --- | --- | --- |
| Development | `http://127.0.0.1:5173/` | Local working copy | Implementer |
| Desktop release | `http://127.0.0.1:4183/` | Local static build (original port 4173 already in use) | Designated local maintainer |
| Public review | [GitHub Pages](https://yorkerhodes3.github.io/synthetic-intestine/) | [Manual workflow](./.github/workflows/pages.yml) on `main` | Repository maintainers |

The second address remains the M0 delivery target. Restore locked dependencies, run checks, build, serve only the output directory on loopback and open it in a clean browser session. Disable external network access and repeat the exercise. Record the revision, scene versions, browser and outcome. Keep the previous passing bundle for rollback.

**Public review, authorized 2026-12-25 and extended 2026-12-26:** The manual Pages deployment adds the two phone previews, blank M0 and M1 packets, and original microscopy and ring comparison sheets to the static build. It does not replace offline testing or include the supplied survey, completed forms or clinical imagery.

**Optical views, requested 2026-12-26.** The [guided camera and microscope](./README.md#take-a-closer-look) are inspection controls outside the original hour estimate. Camera motion follows the deformed reference axis and never drives the solver. The 3D lining uses generated geometry. Four [public-domain NTP rodent fields](./RESEARCH.md#microscopy-atlas) ship with the offline viewer, separate from the synthetic wall and from one another. No human scans, tissue registration or device path is implied.

**Camera integration, 2026-12-27.** Keep Fly-through as a shortcut for review, not a fifth anatomy model. The inset and enlarged Lumen lens use one camera pose. The overview retains its own orbit and zoom. A single draw cycle advances two independent cursors: the tissue sample and the camera's location on its reference path. Every projection uses the same material sites for the villi. The moving lens never supplies load, capsule travel or a new measurement patch. See the [integrated camera checks](./BACKLOG.md#integrated-inspection-camera).

## 8. Quality bar

- **Ready:** approved scope, small task, named requirement or infrastructure reason, completed prerequisites, test case and expected observation. Declare numerical tolerances and units before running checks.
- **Done per item:** demonstrate the acceptance case and a failure path, record the evidence and limitations, obtain human review of the change, then verify the reviewed local build. Use a reviewed change set or a pull request if repository publication is authorized.
- **Numerical checks:** quiet equilibrium, directional stretch, clear gap, opposing reactions, no forced capsule path and time/space refinement. Check water and tracer separately at every sample: at most 1% residual for positive supply, declared absolute tolerance for zero supply, no negative inventories or transfer in the sealed tracer control. Reject unsupported intervals.
- **Interaction checks:** both cutout shapes, keyboard-only operation, reduced motion, visible focus, text equivalents, loading, empty, error and reset states. At 1280 x 800, check reachability. On the recorded desktop, at least 19 of 20 loaded single-frame steps must update **all** visible readings within 250 ms.
- **Human checks:** two independent explanations against the still/video alternative; four correct Case B interpretations without unsupported findings; one unaided reproduction. Record failures as well as passes. These checks do not validate human physiology.

## 9. Risks

Likelihood and impact are planning judgments.

| # | Risk | Likelihood | Impact | Mitigation | Trigger to act |
| --- | --- | --- | --- | --- | --- |
| R-01 | The interactive model teaches no more than a still. | Medium | High | Test the cheapest labeled replay before numerical work. | At M1, if explanations are no better, pause expansion and compare a simpler teaching aid. |
| R-02 | Teardown changes readings or loses the fold. | Medium | High | Keep display transforms separate; compare matching samples. | Any drift or patch mismatch blocks that view. |
| R-03 | Contact or transport is numerically unreliable. | High | High | Start with limiting cases and repeat under refinement. | If a result reverses or a balance fails, withhold it and narrow the supported case. |
| R-04 | Unsupported values or hidden events appear factual. | Medium | High | Preserve provenance and apply visibility rules to every output. | A missing source, leaked answer or unknown shown as zero blocks the affected claim. |
| R-05 | Time or review capacity runs short. | High | Medium | Compare actuals with the fixed baseline after M1 and M3; apply section 11. | No named reviewer by check-in, or the remaining forecast exceeds agreed capacity. |

## 10. Rough effort and schedule

**Original baseline, retained on 2026-12-24.** These are judgment estimates for one implementer familiar with browser graphics and numerical modeling. They include implementation, checks and review preparation; they exclude waiting for reviewers, independent reviewer labor and any new experimental work. They are not measured Teardown 3D delivery times or an estimate of how long an AI session runs.

The 63 tickets add up to `25 x 2 h + 22 x 3 h + 16 x 4 h = 180 h`. The [CoLab planning prompt](https://github.com/Ethical-Tech-CoLab/project-startup-guide/blob/main/prompts/PROMPT-PACK.md) adds a **50% buffer** once: 90 h of contingency, not extra tasks or a statistical confidence interval. The coarse two-to-four-hour sizes give no explicit discount for reuse, AI assistance or batching related work. The owner expects faster delivery. The largest uncertainty in the other direction is getting stable, coupled contact results.

| Milestone | Backlog items | Base hours | With buffer | Cumulative hours |
| --- | --- | ---: | ---: | ---: |
| M0 | T-001 to T-006 | 12 | 18 | 18 |
| M1 | T-007 to T-020 | 42 | 63 | 81 |
| M2 | T-021 to T-030 | 32 | 48 | 129 |
| M3 | T-031 to T-039 | 30 | 45 | 174 |
| M4 | T-040 to T-047 | 24 | 36 | 210 |
| M5 | T-048 to T-053 | 16 | 24 | 234 |
| M6 | T-054 to T-063 | 24 | 36 | 270 |
| **Total** | **63 items** | **180** | **270** | **270** |

Once weekly capacity is known, divide buffered hours by available hours per week and add review waits. At an illustrative 10 hours/week, M1 falls in working week 9 and v1 in week 27, before waits. This is not a delivery promise.

### How to test the estimate

**The 81 h is cumulative, not the price of an exploded view.** Before contingency, M0 is 12 h; M1 is 18 h for geometry and synchronized views, 20 h for teardown and reassembly (T-013 to T-018) and 4 h for accessibility and the teaching comparison. M2 through M4 account for another 86 base hours of mechanics, contact and transport. A fast visual prototype would be encouraging, but it would not measure that work.

**Effort versus elapsed time.** As a scheduling check only, the longest chain in the original `Needs` graph totals 131 unbuffered hours. A two-worker simulation that starts ready work with the longest remaining chain first finishes in 132 working hours. Both assume the original durations, immediate handoffs, no reviewer delays and no contention. They illustrate overlap, not a new forecast: both still contain 180 person-hours of work.

**Calibration rule.** Use the [completion log](./BACKLOG.md#calibration-log) from the first task. At M1 and M3, separate reused interface work, new deformation work, numerical work and review/verification. For accepted, unchanged scope, divide total active implementer hours by total **unbuffered** baseline hours in each group. For example, 6 actual hours against 10 base hours gives 0.60 for that group alone. Report the ticket count, rework and missing records alongside it. Do not pool incomplete tasks, compare with the buffered total or infer physics productivity from viewer work. Record any later forecast separately; never overwrite the original sizes or totals.

## 11. What we will do if we run out of time

1. Keep the original schematic instead of optional atlas geometry. Omit external recordings and image overlays.
2. Keep one reference segment and the required pairs, two cutouts and four closed-device scenes. Defer extra presets, guided tours and visual polish.
3. Use manually repeated, documented observation settings rather than automatic sharing or import.
4. If the required behaviors still do not fit, demonstrate the last passing milestone as a **partial prototype**, not v1. Return scope changes for human approval. Never replace calculated loads with animation, remove evidence labels or relax the checks to meet a date.

## Research addendum

**Approved by the project owner, 2026-12-26.** Retain the existing interface, milestones, prerequisites and **180 base / 270 buffered hours**. The middle column describes checks within v1. The last column covers [separately scoped, unestimated investigations](./BACKLOG.md#research-investigations), not additional v1 requirements. No external dataset, machine interface or additional viewer is required to complete the desktop exercise.

| Decision | Within the existing sequence | Separate investigation |
| --- | --- | --- |
| What counts as the same tissue? | M1/M2: use the reference station, circumferential position, layer and extent. A ring is not a single point; A–B measures the curved axis, not the path along a villus. Read from intact samples, never separated pieces. | T-068/069: compare [MRI](./RESEARCH.md#mri-slices-and-3d-anatomy) and [microscopy](./RESEARCH.md#10-what-microscopy-adds) at their own scales. Start with a labeled reference beside the schematic. Distinguish anatomical similarity from verified correspondence. |
| What makes the wall move? | M2: define unloaded and loaded geometry separately. Compare pressure, radius, axial restraint and passive response before adding activation. Keep material direction, uncertainty and reference state with each quantity. Never calibrate thickness from the drawing. | T-070/072: search for matched [load and geometry](./RESEARCH.md#what-would-determine-muscle-tension); compare directional tension, surface response and uncertainty without pooling methods or species. |
| What could the camera see? | M3/M5: distinguish housing pose, lens pose, patch motion and visibility. A missing view stays unknown. Do not infer the enclosed mechanism's state or a tissue event from any of them. | T-071: compare [virtual camera coverage](./RESEARCH.md#would-a-camera-see-the-same-spot) on the same trajectory. Fix the source frame independently of the viewer's orientation, zoom and crop. |
| What surface participates in exchange? | M4: record the wet area convention and coefficient basis together. Keep water, tracer, dry intervals and unavailable observations distinct. | T-073: compare explicit versus effective microscopic area. Do not multiply by a villus or brush-border factor already implicit in the coefficient. |
| What can another computer reproduce? | M6: keep the text handoff. Include sample, patch, units, validity and limitations. Preserve `unknown`, `not applicable` and measured zero separately. | T-074–076: [JSON replay and connected OR readers](./concepts/scene-replay/RESEARCH.md#8-one-review-interface-for-different-machines) require a separate review. Use offline fixtures and adapters for supported formats and versions, not brand-specific controls in the desk. |

**Evidence boundary.** A microscopy record needs region, species, specimen grouping, acquisition method, preparation, section orientation, physical calibration, channel/depth distinction, layer coverage, rights and revision. Compare a fold crest with a trough; a cropped muscle coat is unobserved, not absent. Use fiber direction as structural evidence only. Neither histology, indentation nor shear-wave imaging supplies a force, depth or safe route for a tissue intervention. M5 retains the [independent outcome rules](./SPECIFICATION.md#case-b-active-capsule-with-an-enclosed-needle).

### First mechanical comparison for M2

This is the **approved acceptance example** for the passive limit. Use an ideal thin circular ring, initially stress-free at radius `R0` (m) and zero pressure difference. Keep the axis at its reference length, prescribe the pressure difference `p = inside − outside` (Pa), and use uniform neighboring rings with no end-cap load, contact, capsule, active muscle or flow in this limiting check. The current partly filled illustration is not the reference geometry.

For a test law only, take hoop tension `N = K (r/R0 − 1)` with `K` in N/m. Balance `N = p r`. With `q = p R0 / K`, the expected radius ratio is `1 / (1 − q)`. At zero load it is 1. Choose a baseline with `q = 0.10`; **double K only**, holding pressure and geometry fixed. The expected ratios are `10/9` and `20/19` respectively. The more compliant ring expands more. `q` is derived, not another input. Reject a conflicting prescribed radius or a load outside this check's stated domain (`0 ≤ q < 1`).

Tolerance: absolute error at most `1e-8` in dimensionless ratios for these algebraic fixtures. This is not a physiological tolerance or an acceptance rule for coupled motion. See the [entry checks for T-021–023 and T-027](./BACKLOG.md#entry-checks-for-m2). If the simple case fails, stop there. Real tissue claims would still require matched, independent evidence.

### M2 implementation decisions, 2026-12-26

- Keep the original illustration as the default. Offer a separate calculated comparison on the same six-second clock. Map dimensionless stretches to the fold display, not display radii or layer thicknesses into the solver. Use a smooth effective bore with the 10 mm reference radius above and the desk's 72 mm axis. The 50 mm fixed-length single-ring fixture remains a separate check.
- Change only hoop stiffness between runs. Use a uniform pressure pulse, independently selectable local circular and uniform longitudinal drives, and a linear axial restraint. No muscle signal is estimated from a picture. Show total membrane tension, not failure strength or layer-specific forces.
- Use sealed liquid ends and a compliant space above a partly filled pocket. Solve pressure and radius together at each station. Transfer liquid only across shared faces, adding to one pocket exactly what leaves its neighbor. Do not prescribe flow and pressure independently. The rendered folds are schematic; show computed liquid occupancy separately.
- **T-030 limits set before the runs:** compare aligned stations and times after halving the time step and station spacing separately and together. Maximum absolute changes: 0.002 in either stretch, 2 Pa in pressure difference, 0.025 N/m in hoop tension and 0.02 in fill fraction. Require relative liquid drift at most `1e-10` (exact zero when dry) and normalized wall balance error at most `1e-8`. Flag changes of ordering beyond the stretch tolerance, including when varying axial restraint. Withhold conclusions outside these checks. These are engineering checks of this example only.

## Reviewer sign-off

- [x] Every milestone ends in something demonstrable.
- [x] Every Must story appears in at least one milestone.
- [x] Technical choices include reasons and alternatives.
- [x] Dependencies, responsible roles and proposed check-in dates are identified.
- [x] Risks have actionable mitigations.
- [x] The original effort baseline is retained for comparison, not a commitment of availability.
- [x] The ordered cut list preserves the approved scope or calls for re-review.

**Reviewer / date:** Project owner / 2026-12-24. **Verdict:** Approved.

**Reviewer notes:** The owner expects the work may go faster and requested no estimate changes. Compare actuals as work proceeds. This decision does not substitute for independent evidence review or the M0 prerequisites.

**Addendum review:** Project owner / 2026-12-26. **Verdict:** Approved, including the evidence boundaries, M2 entry checks and T-069 through T-076 as scoped research. This does not count as the two T-020 teaching comparisons or approve the separate scene replay concept or specification.
