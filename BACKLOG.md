# BACKLOG: Synthetic Intestine

| Field | Value |
| --- | --- |
| Status | Approved v1 baseline · [research investigations](#research-investigations) and [M2 entry checks](#entry-checks-for-m2) approved 2026-12-26 |
| Last groomed | 2026-12-26 |
| Current milestone | M1 · matched comparison ready; 0 of 2 human responses recorded |
| Inputs | [Approved specification v0.2.0](./SPECIFICATION.md) · [Approved plan](./PLAN.md) · [Research](./RESEARCH.md) |

**Build clearance, 2026-12-24:** The owner directed work to proceed using the available evidence and delegated ordinary implementation decisions. Use the [two advisory notes](./RESEARCH.md#independent-ai-reviews) and [source exclusions](./RESEARCH.md#m0-measurement-check) for the bounded local prototype. Neither the advisory reviews nor software tests count as human teaching results.

**Next: T-020.** Use the [blank M1 packet](./M1-REVIEW.pdf) with the [public replay](https://yorkerhodes3.github.io/synthetic-intestine/) or [matched local build](http://127.0.0.1:4183/) and the [facilitator instructions](./README.md#teaching-comparison-t-020). T-004 through T-019 are implemented and software-verified, pending human review. The original estimates and prerequisites stay in the tables below.

## How to read this file

- **ID:** stable, never reused. **Ref:** approved story, requirement or infrastructure reason. `OQ` refers to [open specification questions](./SPECIFICATION.md#12-open-questions-carried-forward).
- **Size:** `S` under one hour, `M` one to four hours. Preserve the original unbuffered estimates; [the plan](./PLAN.md#10-rough-effort-and-schedule) adds 50% once. If a ticket is split, roll actuals up to its original ID without counting the estimate twice.
- **Needs:** prerequisite tickets, not merely the row above. `None` means it can start now. Keep the original ID and estimate in its milestone table as status changes.
- **Status:** `todo`, `doing`, `blocked`, `review` or `done`. Pick the first `todo` whose prerequisites passed. Move a Next item into Now only after adding Given/When/Then criteria.
- **Completion:** attach the result, including failures, to the reviewed change. A scripted scene never counts as a calculated result. Use the [quality bar](./PLAN.md#8-quality-bar) for every item.

## 🔥 Now — current milestone

### M0: Local delivery

| ID | Task | Ref | Size | Needs | Status | Acceptance criteria |
| --- | --- | --- | --- | --- | --- | --- |
| T-001 | Complete the independent evidence check | US-06, FR-15, OQ-01 | M 2h | None | done | Given the approved scope and source review, when two independent reviewers respond, then record each reviewer's decision, the evidence that could change it and one challenged assumption. Keep the check open if either response is missing. |
| T-002 | Reconcile the missing GI simulation report | FR-15, OQ-04 | M 2h | None | done | Given page 2 of the supplied survey, when the owner checks for the cited report, then record the source table, region, units and conditions for wall thickness and the fasting/fed flow pair, or mark each missing item unverified and exclude it from defaults. |
| T-003 | Record the human planning decisions | Infrastructure, OQ-07 | M 2h | T-001, T-002 | done | Given both notes, source gaps and the two approvals of 2026-12-24, when the owner checks readiness, then record reviewer roles, capacity assumptions, spending constraint and review desktop alongside the verdicts. Resolve blocking objections before build work. |
| T-004 | Prepare a repeatable local build | Infrastructure | M 2h | T-003 | review | Given clearance to build, when a fresh working copy restores the locked tools and builds, then the documented commands produce a static bundle with no credentials, raw scans or source PDF. |
| T-005 | Show a map and one evidence card | FR-01, FR-15 | M 2h | T-004 | review | Given the built page, when opened, then the three regions are labeled, only proximal jejunum is marked for simulation and the selected example distinguishes a cited observation from a synthetic assumption. |
| T-006 | Deploy the first local release | Infrastructure, FR-01 | M 2h | T-005 | review | Given the built output and no external network, when opened at `http://127.0.0.1:4183/` in a clean session, then the map and card work without a development server or third-party requests. Record the revision and launch instructions. |

#### Review handoff

**M0 review method change, 2026-12-24:** The owner requested two parallel AI reviews in place of the initial outreach. The notes below complete that advisory exercise. They do not represent a human review or waive the later teaching comparisons at T-020 and T-060. The [original form](./M0-REVIEW.pdf) remains blank.

| Input | State on 2026-12-24 | Disposition for the local build |
| --- | --- | --- |
| [AI-A: imaging and anatomy](./RESEARCH.md#ai-a-imaging-and-anatomy) (T-001) | No objection to the bounded illustration. | Keep the same patch during rotation and include a camera-only control. |
| [AI-B: mechanics and physiology](./RESEARCH.md#ai-b-mechanics-and-physiology) (T-001) | No objection to the scripted comparison. | Check intact versus reassembled readings; no inference of force from motion. |
| Source check (T-002) | [Two tables located](./RESEARCH.md#m0-measurement-check); original report unavailable. | Exclude unsupported defaults. Display published measurements as context only. |
| Readiness (T-003) | Plan and backlog approved; owner authorized proceeding. | One AI-assisted implementation stream, no assumed weekly human hours or paid services. Windows desktop, Edge at 1280 x 800. Use loopback port 4183 because 4173 was occupied. Owner retains scope decisions. |

Keep completed forms private; record only the decisions and reasons needed here. This review concerns the proposed use, not whether the later M1 demonstration succeeds.

### M1: One fold, five layers

Use the [desk exercise](./RESEARCH.md#the-desk-exercise) and [teardown criteria](./SPECIFICATION.md#reversible-anatomy-teardown). These first frames are labeled **scripted illustration**. They test the inspection experience, not contact physics. T-008 establishes the [material patch identity](./PLAN.md#teardown-for-deforming-materials) shared by geometry and playback. T-018 checks that separating and returning the pieces never changes the underlying sample.

| ID | Task | Ref | Size | Needs | Status | Acceptance criteria |
| --- | --- | --- | --- | --- | --- | --- |
| T-007 | Define the versioned capsule-free scene | FR-01, FR-15 | M 2h | T-006 | review | Given the input inventory, when the scene is checked, then each dimension, fluid state and landmark has units where applicable and a source or assumption. Missing required data names the offending field. |
| T-008 | Give the fold a persistent identity | FR-01, FR-03 | M 4h | T-007 | review | Given the reference segment, when a fold is selected, then a labeled ring and two axial landmarks follow the same tissue through a second sample, not the closest screen point. |
| T-009 | Show the five wall layers | FR-01, FR-02 | M 4h | T-008 | review | Given first launch, when the partly filled segment opens paused without a capsule, then the cutaway names all five layers from serosa to mucosa, distinguishes the muscularis mucosae and marks the mesenteric side, scale and direction. |
| T-010 | Add a two-direction teaching replay | FR-03, FR-04 | M 3h | T-008 | review | Given a named reference, when circumference is 80% and axial separation 95% of it, then the trace shows 20% narrowing and 5% shortening, with no force inferred. |
| T-011 | Synchronize the four views and traces | FR-03 | M 3h | T-009, T-010 | review | Given one selected fold, when playing, pausing, stepping and rewinding, then outside, lumen, lengthwise and cross-sectional views and traces agree on patch ID and sample time. |
| T-012 | Add rotation, visibility and restore | FR-02 | M 2h | T-011 | review | Given a paused sample, when a layer is hidden, the organ rotated and the view restored, then every layer returns and all readings, time and patch are unchanged. |
| T-013 | Peel the same window in stages | FR-18 | M 4h | T-012 | review | Given an intact fold, when stepping inward, then serosa, longitudinal muscle, circular muscle and submucosa fold back in that order, labeled and attached at one edge. Back reverses each stage. |
| T-014 | Lift a longitudinal window | FR-19 | M 3h | T-012 | review | Given a selected patch, when its window lifts out, then the five-layer piece and matching outline remain visible together while the rest stays in place. |
| T-015 | Lift a transverse ring | FR-19 | M 3h | T-014 | review | Given the same patch, when a ring is requested, then the complete five-layer ring separates with both edges of the opening identifiable and no duplicate tissue in the assembled view. |
| T-016 | Move and turn either cutout | FR-19 | M 3h | T-015 | review | Given either lifted piece, when translated and rotated by pointer or keyboard, then only the selected piece moves relative to its source patch. Its position and rotation can be read and re-entered exactly. |
| T-017 | Explode and inspect the layers | FR-20 | M 3h | T-016 | review | Given a lifted piece, when separation increases, then five ordered parts, guides and "Illustrative spacing" appear. Selecting a part or its list entry highlights both and shows role, neighbors and origin. |
| T-018 | Reassemble at the current sample | FR-02, FR-21 | M 4h | T-013, T-017 | review | Given any teardown stage, when one frame advances and Reassemble is chosen, then the opening closes on that frame, offsets clear and readings match the intact reference at that time. |
| T-019 | Check accessible controls and recovery | FR-02, FR-18, FR-19, FR-21 | M 2h | T-018 | review | Given no patch, unavailable geometry or an invalid section, when inspection is attempted, then show the reason and an available recovery. Keyboard Back, Next and separation controls work independently of time; reduced motion skips transitions. |
| T-020 | Test whether teardown helps | US-01, US-02, US-07, OQ-01 | M 2h | T-019 | blocked | Given an annotated still and the replay, when two reviewers independently explain each, then record whether both distinguish narrowing from shortening, identify one assumption and name one unknown. If the replay adds nothing, obtain a scope decision before M2. |

#### T-020 teaching comparison

**Preparation complete, not a result.** The [M1 packet](./M1-REVIEW.pdf) matches the actual ring, A–B and reassembly readings. The [M0 brief](./M0-REVIEW.pdf) asks a different question about a capsule and is not the comparator. Each person studies both aids independently, in opposite orders. Use [the same test procedure](./README.md#teaching-comparison-t-020) and keep page 4 and completed copies private.

<details>
<summary>Facilitator key — open only after both rounds</summary>

Cases use samples 0 and 60. Around means outer circumference; along means the curved axial span. Accept explanations in the reviewer's own words. Require the changed and unchanged readings, not just the motion name.

| What the evidence supports | Fold 02, set X | Fold 04, set Y | Readings (mm) |
| --- | --- | --- | --- |
| Shortening only | X1 | Y3 | Around stays 85.0; along 12.0 to 11.4. |
| Camera only | X2 | Y1 | Viewpoint changes; around stays 85.0 and along stays 12.0. |
| Narrowing only | X3 | Y2 | Around 85.0 to 68.5; along stays 12.0. |

For each aid, also record one correct assumption (such as partial fill) and one unknown (such as muscle force). The study ring is **F03 at sample 61, 3.05 s** before and after reassembly: 73.3 mm around, 11.4 mm along. Score each item `supported`, `incorrect` or `not answered`. Preserve reasons, any help given and errors introduced, not just improvements. Do not count practice effects or a preferred appearance as evidence of learning.

</details>

| Independent comparison | Still | Replay | Reassembly and explanatory difference |
| --- | --- | --- | --- |
| Still first | X · pending | Y · pending | Pending |
| Replay first | Y · pending | X · pending | Pending |

Record only a de-identified outcome here. If either comparison is missing, a key distinction fails, or the benefit is unclear, hold M2 and record the owner's disposition. These two reviews cannot validate physiology.

## ⏭️ Next — the milestone after this one

M2 is next. The later groups preserve the rest of v1's scope without treating it as immediately ready. Each row names a result that can be checked when the item is promoted.

### M2: Capsule-free mechanics

| ID | Task | Ref | Size | Needs | Output / check |
| --- | --- | --- | --- | --- | --- |
| T-021 | Specify one mechanical reference case | FR-06, FR-17, OQ-04 | M 2h | T-020 | Record unloaded versus observed shape, pressure reference, axial restraint, end conditions, units and tolerances. Reject incompatible inputs. |
| T-022 | Derive directional stretch from landmarks | FR-04 | M 2h | T-021 | Reproduce the 80% / 95% illustration from coordinates. Reject missing or zero reference lengths. |
| T-023 | Calculate passive ring response | FR-06 | M 4h | T-022 | Check quiet equilibrium and a simple uniform distension case. At equal load with activation off, the more compliant case expands more. |
| T-024 | Separate circular and longitudinal muscle inputs | FR-04, FR-06 | M 4h | T-023 | Display imposed activation apart from calculated deformation. Turning off activation recovers the passive reference. |
| T-025 | Represent partly filled pockets | FR-06, FR-11 | M 4h | T-023 | Account for displaced liquid and available space; distinguish a dry region from an unobserved one. |
| T-026 | Couple fluid loading and wall motion | FR-06, FR-17 | M 4h | T-024, T-025 | A change in wall shape alters fluid loading and feeds back on the next state. No unforced drift or artificial volume source. |
| T-027 | Enforce one-change comparisons | FR-05 | M 3h | T-021 | Accept one allowed difference, list any extra differences and preserve the original baseline. Ignore camera and teardown settings. |
| T-028 | Show paired calculated samples | FR-03, FR-05, FR-06, FR-15 | M 3h | T-026, T-027 | Compare activation and stretch at one cursor. Show units, response assumptions and unknown strength. Distinguish baseline-only and loading states. |
| T-029 | Isolate invalid intervals | FR-17 | M 2h | T-028 | Missing inputs or numerical failure suppress affected readings and conclusions, identify the interval and offer reset without stale data. |
| T-030 | Challenge the numerical reference | FR-06, FR-17, OQ-05 | M 4h | T-029 | Record time-step and spatial refinement results and sensitivity to restraint. Flag reversals or excessive differences. List missing independent comparisons; make no human prediction. |

#### Entry checks for M2

**Approved 2026-12-26** against the [ideal ring case](./PLAN.md#first-mechanical-comparison-for-m2). These clarify existing outputs without promoting tickets, changing prerequisites or adding hours. They are not implementation results.

| Check | Given / when / then |
| --- | --- |
| Reference inputs (T-021) | Given an unloaded reference and a pressure-controlled comparison, when loading is declared, then record units, pressure datum, fixed axial length, end conditions and assumptions. Reject conflicting prescribed radius, invalid reference dimensions, nonpositive stiffness and out-of-domain loads by field. |
| Stretch (T-022) | Given matched reference and current coordinates, when the ring measures 80% and A–B 95% of reference, then recover ratios 0.80 and 0.95 within `1e-8` before rounding. Reject missing, mismatched or zero-length references. A change of camera or display spacing has no effect. |
| Passive response (T-023) | Given the passive fixture, when pressure is zero, then the reference stays unchanged. At equal nonzero pressure, recover `10/9` and `20/19` for baseline and doubled stiffness within `1e-8`. Do not derive stiffness from a teaching texture or an isolated thickness. |
| One change (T-027) | Given the same pair, when stiffness alone changes, then accept it even though derived stretch changes. If pressure also changes, identify both inputs and preserve the baseline. |

### M3: Case A movement and load

| ID | Task | Ref | Size | Needs | Output / check |
| --- | --- | --- | --- | --- | --- |
| T-031 | Add one passive capsule preset | US-03, FR-07, FR-15, OQ-04 | M 2h | T-030 | Version shape, mass, starting pose, contents and release history. Label assumptions; record how the solid displaces fluid. |
| T-032 | Determine clearance at a fold | FR-08 | M 4h | T-031 | Positive clearance gives zero direct contact even with nonzero fluid pressure. Flag unsupported overlap rather than drawing through tissue. |
| T-033 | Separate summed load from net force | FR-08 | M 4h | T-032 | Check equal and opposite reactions. Symmetric contacts give positive compression but zero net contact force. |
| T-034 | Account for motion and rotation | FR-07, FR-08 | M 4h | T-033 | Separate fluid force, direct contact, sliding resistance and moments. Check the stationary symmetric case and avoid double-counted support. |
| T-035 | Return the capsule reaction to the wall | FR-07, FR-17 | M 4h | T-034 | Motion follows the calculated interaction, not keyframes. Changes in gap affect both contents and wall. Infeasible intervals fail explicitly. |
| T-036 | Match traveling and mixing cases | FR-05, FR-07 | M 3h | T-035 | Only relative pulse timing differs. Verify equal amplitudes, counts, durations, geometry, properties, starting state, release and observation window. |
| T-037 | Distinguish pause, reversal and exit | FR-09 | M 2h | T-035 | Verify direction changes against a known trace; a capsule present at the last sample reports "exit not observed". |
| T-038 | Link contact, stretch and motion traces | FR-07, FR-08, FR-09 | M 3h | T-036, T-037 | Display load, position, orientation, local stretch and gaps with distinct units. Capsule-free contact is not applicable, not measured zero. |
| T-039 | Stress-check the passive comparison | FR-07, FR-08, FR-17 | M 4h | T-038 | Repeat under refinement and alternative support assumptions. Withhold unstable conclusions; compare reassembled and intact loads at matching times. |

### M4: Case A water and tracer

| ID | Task | Ref | Size | Needs | Output / check |
| --- | --- | --- | --- | --- | --- |
| T-040 | Declare the synthetic receiving compartment | US-04, FR-10, FR-15, OQ-03, OQ-06 | M 2h | T-039 | Name the neutral tracer, area convention, water direction and hypothetical coefficients. Do not imply a real formulation or systemic exposure. |
| T-041 | Track the water budget | FR-10, FR-11 | M 4h | T-040 | Account for initial water, inflow, reflux, exits and assumed wall exchange. Feed volume changes back to the pocket. |
| T-042 | Track capsule and lumen inventories | FR-11 | M 3h | T-040 | Release moves tracer between compartments once. Account for material remaining in a capsule that leaves the section. |
| T-043 | Contrast sealed and permeable cases | FR-10, FR-11 | M 4h | T-041, T-042 | Preserve zero tracer transfer in the sealed control. In the other case, add each transferred amount once to the receiver using one area convention. |
| T-044 | Enforce both balances at every sample | FR-11, FR-17 | M 3h | T-043 | A residual of 1 in 100 passes and 1.1 fails. Check declared zero-supply tolerance, negatives, and nonzero sealed transfer independently. |
| T-045 | Integrate exposure only on observed wet intervals | FR-12 | M 3h | T-043 | Plot local concentration, its time integral and cumulative transfer separately. Neither zeros nor interpolation span dry or unknown gaps. |
| T-046 | Demonstrate identical concentrations with different inventories | FR-10, FR-11, FR-12 | M 3h | T-044, T-045 | From 100 units in 10 mL, finish at 8 mL: show 12.5 units/mL with zero transfer versus 10 with 20 units transferred. Show residuals separately. |
| T-047 | Repeat the coupled pair with teardown | FR-07, FR-11, FR-17, FR-21 | M 2h | T-046 | For both cutouts and the intact view, match inventories and loads by sample. A display gap never changes wetting or transfer. |

### M5: Case B observation only

| ID | Task | Ref | Size | Needs | Output / check |
| --- | --- | --- | --- | --- | --- |
| T-048 | Define what each view can reveal | FR-13, FR-14, OQ-02 | M 2h | T-030 | Set visible intervals, independent evidence and expected interpretations for the four closed-housing scenes. No working mechanism or actuation controls. |
| T-049 | Distinguish roll from a passing fold | FR-13 | M 3h | T-048 | Scene one has relative rotation without travel. Scene two changes the adjacent tissue, not the housing orientation or prior patch history. |
| T-050 | Distinguish joint motion from obscuration | FR-13, FR-14 | M 3h | T-048 | Scene three preserves relative orientation. Scene four hides the patch; a status message leaves orientation indeterminate. |
| T-051 | Capture two independent readings of the scene | FR-13 | M 3h | T-049, T-050 | Record capsule-only first, then assisted interpretation. Preserve both, allow "unknown" and delay reveal until both exist. |
| T-052 | Keep device and tissue findings separate | FR-14, OQ-03 | M 2h | T-051 | For status or contact alone, movement of the enclosed needle, deposit, muscle involvement, breach and leakage stay independently unknown. |
| T-053 | Check all reveal paths | FR-13, FR-14, FR-17 | M 3h | T-052 | Verify all four answers. Disable teardown during capsule-only review. Labels, keyboard and assisted views respect obscuration. An incomplete replay cannot be scored. |

### M6: Reproducible local release

| ID | Task | Ref | Size | Needs | Output / check |
| --- | --- | --- | --- | --- | --- |
| T-054 | Produce the observation record | FR-15, FR-16 | M 3h | T-047, T-053 | Include versions, pair and change, sample, patch, camera, cutout shape, stage, pose, focus, readings, provenance, gaps and competing explanations. Respect replay visibility. |
| T-055 | Recreate a comparison from text | FR-16, FR-17 | M 3h | T-054 | Re-enter settings at recorded precision. A missing version is refused. Failed copy leaves selectable text; no upload or silent substitution. |
| T-056 | Check provenance, rights and session boundaries | FR-15, FR-16 | M 2h | T-055 | Review all input labels and asset rights. Clearing removes local choices and runs; no tracker, account, remote dependency, device connection or hidden-answer export. |
| T-057 | Exercise empty, loading and error states | FR-02, FR-13, FR-15, FR-17 | M 3h | T-055 | Walk every [interface row](./SPECIFICATION.md#6-screens--interface). Check named failure, disabled actions, no stale values, source warning and recovery. |
| T-058 | Measure end-to-end step time | US-01, FR-03 | M 2h | T-055 | Record desktop, browser and 20 loaded steps. At least 19 update all visible readings within 250 ms, measured to the last visible update. |
| T-059 | Repeat the desk exercise without a mouse | US-07, FR-18, FR-19, FR-20, FR-21 | M 2h | T-055 | At 1280 x 800 check keyboard-only teardown, visible focus, text equivalents, readable labels, reduced motion and no inaccessible controls. |
| T-060 | Obtain independent teaching and replay results | US-01, US-02, US-05, FR-16, OQ-01 | M 2h | T-057, T-059 | Record two independent explanations against the still, four correct assisted interpretations with no unsupported findings, and one unaided reconstruction in a fresh session. |
| T-061 | Verify the complete numerical examples | FR-06, FR-08, FR-11, FR-12, FR-17 | M 3h | T-047 | Record limiting cases, convergence, sealed control, thresholds and rejected examples against the versioned release inputs. Include failures. |
| T-062 | Package the local candidate | Infrastructure | M 2h | T-056, T-058, T-060, T-061 | Ship a candidate bundle and local instructions for launch, reproduction, limitations and rollback. Verify clean offline launch and recovery of the previous bundle. |
| T-063 | Decide whether v1 is complete | Infrastructure, US-06 | M 2h | T-062 | Cross-reference each FR and section 9 target to evidence. Record the owner's verdict against all six [v1 checks](./SPECIFICATION.md#11-definition-of-done-for-the-whole-v1). Missing evidence keeps v1 open. |

## 🧊 Later — ideas, nice-to-haves, out-of-scope-for-now

Not included in the effort estimate. Promote only after a scope decision.

| ID | Task | Ref | Why not now |
| --- | --- | --- | --- |
| T-064 | Compare an attributed atlas map with the original schematic | US-01, FR-15 | Requires release-specific rights and a demonstrable orientation benefit. |
| T-065 | Compare a cleared recorded-motion overlay with the synthetic replay | US-05, OQ-02 | Requires independent timing and visibility evidence; no patient uploads. |
| T-066 | Compare calculated and pressure-only load estimates against held-out records | US-03, OQ-05 | Requires matched measurements, uncertainty and a separate decision about predictive claims. |
| T-067 | Replay a bending leaf with the same selection, separation, labels and reassembly controls | US-07, FR-21 | Unestimated portability test after v1. Swap shape, layers, supported operations and motion data without editing the viewer. Verify the same patch returns at the current frame; no reuse of bowel physics. |
| T-068 | Assess an [MRI slice stack and matching labels](./RESEARCH.md#mri-slices-and-3d-anatomy) for an external anatomy comparison | US-01, FR-15, OQ-04 | Later, unestimated. Document rights, subject grouping, field of view, acquisition state and resolution. Compare visible boundaries and surrounding landmarks only. No patient uploads or v1 scan dependency. |

## Research investigations

**T-069 through T-076 approved by the project owner, 2026-12-26.** These are unestimated investigations outside the v1 baseline. Each retains its stated prerequisites. T-074 through T-076 belong to the [separate scene replay draft](./concepts/scene-replay/CONCEPT-IDEA.md) and still require its own approvals. None adds a control, data feed or device connection to the desk.

| ID | Research question | Prerequisites and proposed owner | Evidence to review before expanding scope |
| --- | --- | --- | --- |
| T-069 | Does a [microscopic reference](./RESEARCH.md#10-what-microscopy-adds) clarify the five layers? | T-009, OQ-04 · anatomy reviewer | Compare a calibrated crest and trough with the schematic. Separate plica, villi, crypts and brush border. A cropped muscle coat stays unknown; a channel stack is not depth. Record rights, region, specimen, orientation, coverage and correspondence. |
| T-070 | Can a record constrain [active versus passive wall response](./RESEARCH.md#what-would-determine-muscle-tension)? | T-021, OQ-05 · biomechanics reviewer | Audit time-matched local geometry, pressure difference, restraint, passive reference and uncertainty. Identify held-out records or report which quantities remain unidentifiable. No pooled human/animal coefficients or new specimen work. |
| T-071 | Can a camera keep the same [finite patch in view](./RESEARCH.md#would-a-camera-see-the-same-spot)? | T-048, OQ-02 · imaging reviewer | Compare forward and side views over identical synthetic motion. Separate crop, occlusion, usable detail, roll and reacquisition. A display resize must not change source coverage. A hidden or ambiguous patch cannot inherit the nearest fold's identity. |
| T-072 | Which [mechanical comparisons](./RESEARCH.md#surface-stiffness-and-wall-integrity) are defensible? | T-030 and T-070, OQ-05 · biomechanics reviewer | Keep directional tension, surface response and shear-wave speed in distinct panels with units, method, spread and unavailable regions. Use the 33 ileal observations only as a method check, not a jejunal law. Keep layer continuity and leakage separate under T-052. |
| T-073 | Is microscopic area counted exactly once? | T-040, T-044 and T-069, OQ-06 · transport reviewer | Compare equivalent explicit and effective area conventions on synthetic material. Match transfer and both balances, reject a repeated area multiplier and distinguish dry from unobserved intervals. |
| T-074 | Can an independent reader reconstruct the [scene snapshot](./concepts/scene-replay/CONCEPT-IDEA.md#4-the-idea)? | Separate concept and specification approval · replay reviewer | Distinguish F03 samples 60 and 61, match the four displayed readings and preserve the view flags. Reject an unavailable version instead of approximating. |
| T-075 | Can [two offline readers](./concepts/scene-replay/RESEARCH.md#a-substitution-test-using-the-same-frame) substitute for each other? | T-074 and explicit companion scope · interoperability reviewer | Match one-based frame 8 and zero-based copy index 7 only with documented provenance, frame mapping and clock. Reject a preview, missing map, reset clock and unsupported version. Report losses in the receipt. No device commands. |
| T-076 | Does the [two-room handoff](./concepts/scene-replay/RESEARCH.md#6-two-json-messages) preserve uncertainty? | T-075 and synthetic correspondence truth · imaging reviewer | Recover an unambiguous match and withhold the disputed overlay when two loops are plausible despite identical external landmarks. Report correct, wrong, unknown and unavailable cases separately. |

## ⛔ Blocked

**T-020 · project owner · proposed check-in 2026-12-30.** Confirm T-019 review and obtain the two independent human comparisons. T-021 waits for that evidence and a scope decision if the replay adds nothing. No human responses have been recorded. AI critiques, software checks and a prepared form cannot close this gate. T-060 remains a separate later v1 check.

## ✅ Done

2026-12-24: T-001 through T-003 cleared for the local illustration under the owner's delegated decision. See the [review handoff](#review-handoff). [Public review](./PLAN.md#7-environments-and-deployment) was authorized separately on 2026-12-25. No live-subject work is included.

### Local verification, 2026-12-24

- **T-004 to T-006:** [Launch instructions](./README.md#run-locally). A fresh locked install reproduced the static bundle. The local page, map and evidence opened with no external runtime dependency. Map-only checkpoint: entry page SHA-256 prefix `95acacca72f6`.
- **T-007 to T-019:** `jejunum-desk` scene 1.0, entry page SHA-256 prefix `58793224983f`. Five [model checks](./tests/teaching.test.js) and seven [Edge journeys](./tests/desk.spec.js) passed. Each reassembled cutout matched an untouched frame's WebGL pixels, projected labels and readings. The tests also cover a lost graphics capability and motion preferences.
- **Timing check, not clinical validation:** Windows, Edge 159.0.4402.72 headless, 1280 x 800. With a loaded exploded ring, each of 20 steps reached the second animation frame after updating the displayed clock within 250 ms (slowest 183 ms). This includes a paint opportunity, not a hardware display latency measurement.

### M1 review preparation, 2026-12-26

- **T-007/008/019:** Missing names and duplicate fold stations now fail explicitly. Five invalid catalog examples (missing name, repeated station, missing initial fold, missing fold list, missing provenance) left playback disabled and the region map accessible in Edge.
- **T-010/011:** In Shortening only, F02 sample 5 previously displayed `-0.0%` narrowing in Edge. Centering the ring before measuring eliminated translation round-off at its source. All 2,420 fold/motion/sample combinations retained the same circumference at displayed precision as the world-coordinate perimeter. The chart, accessible time label and observation agree on `0.0%` for the reproduced case.
- **Local candidate:** `jejunum-desk` 1.0, entry SHA-256 prefix `c596ef93e545`. Six model checks and eleven browser journeys passed. Edge 159.0.4402.72, 1280 x 800: all 20 loaded steps reached the second animation frame within 250 ms (slowest 67 ms).
- **T-020 materials:** [Blank packet](./M1-REVIEW.pdf), SHA-256 prefix `5ac87b51b722`. Six unseen case pairs checked against the source traces. The 16 fields saved and reopened in two isolated test copies; the original is blank. This is not ticket acceptance.

### Calibration log

Entries below are **partial checkpoints**, not completed-task times. Start a record when picking up a ticket and finish it only after acceptance. Keep the [original estimate and calibration method](./PLAN.md#how-to-test-the-estimate) separate from observed time.

| Milestone / ID | Work type and reuse | Base h | Started / accepted (UTC) | Active person-min (rework subset) | Agent elapsed min | Independent review min | Blocked / wait min | Scope change, result and evidence |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| M0 / T-002 | Evidence / prior audit | 2 | 2026-12-24 17:03:20 / 18:33:16 | unknown | 7.9 | unknown | unknown | Through 17:11:12 UTC: source reconciliation and table checks. Original report not supplied. [Evidence](./RESEARCH.md#m0-measurement-check) |
| M0 / T-001 | Review preparation / new illustration | 2 | 2026-12-24 17:11:12 / 18:33:16 | unknown | 3.4 | unknown | unknown | Through 17:14:36 UTC: [blank packet](./M0-REVIEW.pdf), render checks and two in-memory form tests. No human responses counted. |
| M0 / T-003 | Readiness | 2 | 2026-12-24 18:33:47 / 18:37:22 | unknown | 3.6 | unknown | unknown | Owner go-ahead, scope and port checks; no deadline or weekly capacity assumed. |
| M0 / T-004 to T-006 | Local delivery | 6 | 2026-12-24 18:37:22 / pending | unknown | 5.0 | unknown | unknown | Through 18:42:21 UTC. Built twice, checked offline. Two earlier ports occupied; moved to 4183. |
| M1 / T-007 to T-019 | Original geometry, UI and verification | 40 | 2026-12-24 18:42:21 / pending | unknown | 50.8 | unknown | unknown | Through 19:33:07 UTC. Includes fixing a cross-section import, label collisions and tests sampling before reassembly settled. Excludes T-020. |
| M1 / T-020 | Matched still, case sheets and response form | 2 | 2026-12-26 21:40:31 / pending | unknown | 19.2 | unknown | unknown | First packet check through 21:59:41 UTC. Wall time overlaps microscopy research and M1 fixes; not a separate measure of active effort. Human results pending. |

**T-001 follow-up, 2026-12-24:** AI-A and AI-B ran in parallel (reported elapsed times at retrieval: 113 s and 144 s respectively). Keep these separate from the form preparation above. They overlap and are not human reviewer minutes.

Record implementation, checking and review preparation once per person. Rework is part of active time, not an extra charge. Report agent runtime, external waits and independent review separately; they can overlap and must not be added to hands-on effort. Derive milestone elapsed time from first start to last acceptance, not the sum of overlapping intervals. Mark unmeasured fields **unknown**, never zero. Preserve failures, scope changes and the reviewed change or PR reference.

## 🐞 Bugs

No open defect from this verification pass. For each future bug, record ID, scene version, sample and patch, reproduction steps, expected versus actual behavior, severity and status.

## ❓ Questions for the reviewer

See [specification section 12](./SPECIFICATION.md#12-open-questions-carried-forward). OQ-07 has a working decision for the desk prototype only; other questions remain open.

| ID | Decision to record | Ticket |
| --- | --- | --- |
| OQ-01 | What does the interactive view teach that the annotated still does not? | T-001, T-020, T-060 |
| OQ-02 | Which motions and component states are independently observable? | T-048, T-065 |
| OQ-03 | Which receiving compartment is represented, and which tissue outcomes remain unknown? | T-040, T-052 |
| OQ-04 | Which inputs have compatible region, loading and release evidence? | T-002, T-021, T-031, T-068 |
| OQ-05 | Are independent paired pressure, motion and contact measurements available? | T-030, T-066 |
| OQ-06 | Is there a compatible water-corrected solute reference and a transport reviewer? | T-040 |
| OQ-07 | Who owns review and capacity, what is the spending limit, and what stays outside v1? | T-003 |

## Grooming checklist (run this weekly)

- [ ] Every Now item is sized S or M and has acceptance criteria.
- [ ] Every Now item traces to the specification or is justified infrastructure.
- [ ] Finished items moved to Done with their review record.
- [ ] Blocked items have a named person and a date.
- [ ] New ideas went to Later, not silently into Now.
- [ ] The first Now item is the most valuable available action.

**Backlog review:** Project owner / 2026-12-24. **Verdict:** Approved baseline. Ticket order, prerequisites and original v1 hours are unchanged.

**Addendum review:** Project owner / 2026-12-26. **Verdict:** Approved the [M2 entry checks](#entry-checks-for-m2) and [eight research investigations](#research-investigations). Approval of the work does not establish its results or close delivery tickets.
