# SPECIFICATION: Synthetic Intestine

| Field | Value |
| --- | --- |
| Status | Approved |
| Concept doc | [CONCEPT-IDEA.md](./CONCEPT-IDEA.md) · project owner approved progression to specification on 2026-12-23 |
| Evidence | [RESEARCH.md](./RESEARCH.md) · source audit, physical reasoning and limits |
| Author | AI-assisted draft from the project owner's brief |
| Reviewer(s) | Project owner; independent evidence review pending |
| Version | 0.2.0 |
| Last updated | 2026-12-23 |

## 1. Summary

Synthetic Intestine is a digital anatomy workbench for exploring a short segment of the adult small intestine at a desk. A researcher follows one fold through a contraction, changes one assumption and compares what happens without a capsule, with a passive capsule or in an enclosed-device replay. The result is a reproducible observation, a competing explanation and a statement of what the model cannot establish.

## 2. Goals and non-goals

**Goals for v1**

1. Locate the duodenum, jejunum and ileum, then peel back a synthetic proximal jejunal wall or lift out a section and separate its layers for inspection.
2. Make muscle action, passive resistance to stretch and the forces exchanged with a capsule distinguishable. Removing a layer from view must not remove its mechanical contribution.
3. Separate water movement, tracer exposure and tracer transfer in Case A. Distinguish capsule rotation, tissue motion and missing evidence in Case B.
4. Let a second person reproduce a comparison and trace its inputs to a source or an explicit assumption.

**Non-goals:** No full-length gut mechanics, patient-specific twin, diagnosis, device control, needle deployment, penetration prediction, dose selection or safety/efficacy assessment. No new animal, donated-tissue or live-subject study. [Later tissue comparisons](./RESEARCH.md#what-tissue-evidence-could-add) are separate work, not prerequisites for the desk exercise.

## 3. Users and permissions

These are activities, not signed-in accounts. Everyone starts with the same read-only reference material.

| Role | Can do | Cannot do |
| --- | --- | --- |
| Researcher | Inspect anatomy, run supplied comparisons, reset and copy a local observation record. | Alter references, upload patient data or send commands to a device. |
| Reviewer | Repeat the researcher's actions, record interpretations locally and reveal the synthetic reference answers after comparison. | Change the reference answers, certify a clinical outcome or approve a document through the workbench. |
| Project owner | Accept or return documents and approve changes to the reference set outside the workbench. | Treat a replay or this draft as independent scientific validation. |

## 4. User stories

| ID | Story | Priority |
| --- | --- | --- |
| US-01 | As a researcher, I want to follow a fold from the organ map into a cutaway so I can identify which tissue I am looking at. | Must |
| US-02 | As a researcher, I want to pause and compare two contractions so I can tell narrowing from shortening and imposed motion from a calculated response. | Must |
| US-03 | As a capsule researcher, I want to compare movement and contact so I can explain why a stationary capsule may still carry load. | Must |
| US-04 | As a transport researcher, I want separate accounts for water and tracer so I can tell concentration changes from transfer. | Must |
| US-05 | As a reviewer, I want to compare the capsule view with a tissue-following view so I can distinguish relative motion from an event I cannot observe. | Must |
| US-06 | As a second reader, I want to reproduce a result and inspect its evidence so I can challenge the explanation. | Must |
| US-07 | As a researcher, I want to take the wall apart and put it back together around the same fold so I can see how the two muscle layers fit between the lining and the outer covering. | Must |

## 5. Functional requirements

### Anatomy and comparison

| ID | Requirement | Story | Acceptance criteria |
| --- | --- | --- | --- |
| FR-01 | Open on the capsule-free reference scene. | US-01 | Given a new session, when the workbench opens, then the map identifies all three regions, marks the proximal jejunum as the only simulated region and shows its partly filled segment paused without a capsule. |
| FR-02 | Inspect layers without modifying the run. | US-01 | Given a paused fold, when the user rotates, hides a layer or uses the [teardown controls](#reversible-anatomy-teardown), then the patch, time, simulation inputs and readings remain unchanged. Restoring the view restores every layer. |
| FR-03 | Keep all views on one clock. | US-01 | Given a selected fold, when the user plays, pauses, steps or rewinds, then the outside, lumen, longitudinal cutaway, cross-section and traces show the same sample time and patch identity, with scale and direction. |
| FR-04 | Measure change in two directions against a named reference frame. | US-02 | Given a ring at 80% of its reference circumference and two wall landmarks at 95% of their reference separation, when inspected, then the display reports 20% narrowing around the ring and 5% shortening along it, not a muscle force. |
| FR-05 | Compare a baseline with one declared change. | US-02 | Given a quiet reference, when the researcher selects a contraction comparison, then both runs start from the same state, identify the changed input and share a time cursor. A second input difference blocks the paired comparison and is named. |
| FR-06 | Distinguish active input from passive wall response. | US-02 | Given a capsule-free comparison with the same distending load and no muscle activation, when only the synthetic wall's resistance to stretch changes, then the more compliant reference case expands more. The display identifies the assumed response law, calculated stretches and unknown failure strength. |

### Case A: Passive capsule and intact lining

| ID | Requirement | Story | Acceptance criteria |
| --- | --- | --- | --- |
| FR-07 | Compare traveling and mixing contractions. | US-03 | Given the same passive capsule, segment, contents and release history, when muscle timing changes, then only the relative timing of local pulses differs. Pulse count, amplitude and duration stay fixed. Capsule position, rotation and wall deformation are results, not prescribed paths. |
| FR-08 | Show load separately from motion. | US-03 | Given a clear gap, when inspected, then direct contact load is zero even if fluid pressure is present. Given equal opposing contacts on a stationary capsule, when inspected, then net contact force is zero but summed compressive load is positive. |
| FR-09 | Track movement through the observation window. | US-03 | Given a pause followed by reversal, when replayed, then the position trace shows both. If the capsule remains in the segment at the final sample, the report says "exit not observed" rather than assigning a transit time. |
| FR-10 | Separate water movement from tracer exposure and transfer. | US-04 | Given 100 tracer units in 10 mL and a wall impermeable to tracer, when water alone falls to 8 mL, then concentration rises from 10 to 12.5 units/mL, tracer inventory stays 100 and transfer stays zero. |
| FR-11 | Account for both materials independently. | US-04 | Given the same starting pocket, when 20 tracer units enter the modeled receiving compartment and 8 mL remain in the lumen, then luminal concentration is 10 units/mL and the 20 units are counted once. A balance error above the section 8 limit invalidates the result. |
| FR-12 | Show local exposure at the selected patch. | US-04 | Given a wet patch followed by a dry or unobserved interval, when the user inspects the trace, then surface concentration, its time integral over observed wet intervals and cumulative transfer are distinct. Gaps are labeled and excluded, not filled with zeros. |

### Case B: Active capsule with an enclosed needle

| ID | Requirement | Story | Acceptance criteria |
| --- | --- | --- | --- |
| FR-13 | Compare two views of each closed-device replay. | US-05 | Given one of the four scenes below, when the reviewer records a capsule-only interpretation and then a cutaway-assisted interpretation, then both remain visible and the reference answer is revealed only after both are recorded. |
| FR-14 | Keep device and tissue findings independent. | US-05 | Given only a status message or apparent contact, when the timeline is inspected, then needle movement, deposit location, muscle involvement, full-wall breach and leakage each remain unknown unless separately evidenced. No action or preferred orientation is recommended. |

These [four synthetic reference cases](./RESEARCH.md#active-capsule-replay-check) test interpretation. The needle remains enclosed. The cutaway may disclose known synthetic motion; it cannot invent information absent from both views.

| Scene | Expected interpretation after both views |
| --- | --- |
| Capsule rolls in place | Relative orientation changes without forward travel. |
| Fold moves past a still housing | Adjacent tissue changes; the original patch keeps its own history. |
| Capsule and patch turn together without slipping | Body orientation changes; relative orientation does not. |
| Patch disappears while a status message appears | Relative orientation during the gap is unknown. The message is not evidence of a tissue event. |

### Evidence and reproducibility

| ID | Requirement | Story | Acceptance criteria |
| --- | --- | --- | --- |
| FR-15 | Explain the origin and limits of every displayed quantity. | US-06 | Given a reading, when its evidence is opened, then the reader sees its units, origin, conditions, uncertainty or reason for absence, and the contributing source or assumptions. A published observation cannot be relabeled as a result of this run. |
| FR-16 | Provide a copyable observation record. | US-06 | Given a paused comparison, when a second reader uses the recorded scene version, changed input, patch, views and time in a fresh session, then the same teardown arrangement, readings and evidence labels appear at displayed precision. An unavailable version is reported, never silently substituted. |
| FR-17 | Separate failed runs from usable observations. | US-06 | Given a missing required input, incompatible conditions or a failed numerical check, when a run is requested, then the workbench names the problem, marks the affected interval invalid and excludes it from conclusions. Reset returns to the unchanged reference scene. |

### Reversible anatomy teardown

Use the [Lenovo AI Rack teardown](https://yorkerhodes3.github.io/teardown-3D/) as an interaction reference: start assembled, separate parts in stages, inspect a labeled part and reverse the sequence. The anatomy desk offers two paths from **Intact**: **Peel** on the organ, or **Lift out** a section and **Explode** it into layers. Hiding or fading tissue alone does not satisfy either path.

| ID | Requirement | Story | Acceptance criteria |
| --- | --- | --- | --- |
| FR-18 | Peel back one layer at a time. | US-07 | Given a selected fold, when the researcher steps inward, then the serosa, outer longitudinal muscle, inner circular muscle and submucosa successively fold back from the same window to expose the mucosa. Peeled layers remain visible, labeled and attached at one edge. Stepping back replaces one layer at a time. |
| FR-19 | Lift out a movable cutout. | US-07 | Given a selected patch, when the researcher chooses a longitudinal window or a transverse ring and lifts it aside, then the complete five-layer piece remains visible beside its outlined source opening. The researcher can move and rotate it independently while the rest of the segment stays in place. |
| FR-20 | Separate and inspect the lifted layers. | US-07 | Given a lifted section, when the researcher increases separation, then five distinct pieces spread apart in anatomical order with labels and guides back to their original positions. Selecting a piece or its name highlights both and shows its role, neighbors and corresponding location on the segment. |
| FR-21 | Reassemble at the current sample. | US-07 | Given a peeled or exploded view, when the researcher advances one simulation frame, then the pieces follow the same tissue patch at the new time. Choosing **Reassemble** returns every piece to its current anatomical position, closes the opening and clears display offsets without rewinding or resetting the run. |

## 6. Screens / interface

These are linked views of one workbench. Switching views preserves the current run, time and patch. While loading, show the requested scene or interval, disable dependent actions and never display old readings under a new label.

| View and access | Purpose, controls and next action | Empty state | Error and recovery |
| --- | --- | --- | --- |
| Anatomy desk · everyone | Locate the segment, inspect layers, select a fold and step through its motion. Open a comparison. | No patch selected: show landmarks and invite selection. | Missing geometry: name the asset, disable its measurements and offer a return to the map. |
| Teardown on the anatomy desk · everyone | Choose **Peel** or **Lift out**. Use **Back**, **Next** or the **Teardown** slider to adjust exposure or separation independently of the time cursor. Select a layer in the view or list, then **Reassemble** in one action. | No patch selected: prompt for a fold and show the available cutout shapes. | If a section cannot be represented, explain why, retain the last valid view and offer another patch or **Reassemble**. |
| Comparison and traces · everyone | Choose the paired case, scrub both traces and inspect loads or inventories at the cursor. Open evidence for a reading. | Baseline only: show eligible comparisons, not an empty second graph. | Mismatched conditions or invalid run: show differences or failed checks and allow reset. |
| Enclosed-device review · reviewer activity | Switch from capsule-only to assisted view, record each interpretation and compare with the answer. | No response: keep the answer hidden and offer "unknown". | Incomplete replay: identify the missing interval and prevent scoring it. An intentional obscuration is a valid scene. |
| Evidence and observation · everyone | Read sources, assumptions and limits; copy a record for a second reader. | No reading selected: show the scene's assumptions. | Unavailable source: retain citation and access warning. Failed copy: leave the text selectable. |

## 7. Data model

Fields are required unless marked **optional**. A quantity carries a value and unit, or a reason it is unavailable. Labels distinguish **published observation**, **assumption**, **calculated result**, **scripted illustration** and **unknown**.

| Record | Fields and types | Use |
| --- | --- | --- |
| Evidence | ID, label, source or rationale, applicability and uncertainty (text); citation, version, rights, species, region, preparation and measurement conditions (required for published data) | Source details and limits for each input and finding. |
| Scene | ID and version (text), case (choice), region, layers and landmarks (labeled lists), reference dimensions, wall response, initial contents, muscle and boundary conditions (quantities or descriptions with evidence IDs); capsule and release assumptions where applicable | Defines the starting state and supported comparisons. |
| Run | ID, scene version, baseline run ID and changed input for paired runs, observation window (seconds), check results and validity by interval (list) | Keeps a comparison separate from its baseline. |
| Sample | Run ID, time (seconds), patch and landmark IDs, wall geometry, directional stretches, activation and pressure (quantities); capsule pose, contact load, wetting, concentration and transfer where applicable | Shared view state and traces. Each reading links to evidence or contributing inputs. |
| Balance | Run ID, sample time, material, initial amount, incoming, remaining by compartment, outgoing, documented loss and residual (quantities) | Separate water and tracer accounts. |
| Replay | Scene ID, time intervals, visible information by view, device and tissue findings with evidence, reference interpretation and two optional reviewer choices | Case B comparison and reveal. |
| Teardown view | Source patch ID, mode (intact, peeled, lifted or exploded), cutout shape when lifted or exploded, peel stage or separation setting, piece position and rotation relative to the patch, optional focused layer ID | Recreates the inspection as part of the observation's view settings, never as a second tissue sample or a changed run input. |
| Observation | Run and scene references, baseline and change if paired, patch, time, view settings, readings, evidence labels and unresolved alternatives | Human-readable record sufficient to repeat the observation. |

One scene supports many runs. Each run owns its samples and balances. The selected time and patch identify the readings in an observation. Repeating a run does not overwrite the baseline.

**Retention / deletion:** Supplied reference material is read-only. Selections, runs and review choices last only for the local session; clearing the session removes them. A copy deliberately saved outside the workbench remains under the user's control. No personal identifiers or patient records are requested.

## 8. Business rules and edge cases

1. **Map versus model.** The map supplies location, not material properties. The cutaway labels mucosa, submucosa, inner circular and outer longitudinal muscle, serosa and mesenteric attachment. Distinguish the thin muscularis mucosae from the main muscle coat. Mark magnified or unresolved detail as illustrative.
2. **Physical response.** Declare the reference shape, stretch directions, external pressure, end conditions and restraint. The [wall and contents](./RESEARCH.md#3-wall-mechanics) respond to one another. A prescribed animation may illustrate motion but cannot supply a calculated contact load. Check quiet equilibrium, opposing reactions and sensitivity to time and spatial resolution before interpreting differences.
3. **Units and uncertainty.** Keep pressure (Pa), force (N), force per length (N/m) and dimensionless stretch distinct. Do not convert an aggregate measurement into a local strength limit. Unknown is not zero; a capsule-free run has no applicable capsule load. If plausible assumptions reverse a conclusion, report both explanations.
4. **Conservation.** At each sample, for each material, compare `initial + incoming` with `remaining + outgoing + documented losses`. Include all compartments and both segment exits. Release and internal transfer move inventory; neither creates new input. The absolute difference divided by positive supply must be **at most 1%**. For 100 units, a residual of 1 passes and 1.1 fails. With zero supply, require zero inventory and outflow within a declared absolute numerical tolerance; never divide by zero. Reject negative inventories and any tracer transfer in the sealed control.
5. **Interpretation.** [Osmosis concerns water](./RESEARCH.md#5-what-crosses-an-intact-wall). Case A transfer ends at a named synthetic receiving compartment, not the bloodstream. Do not double-count microscopic surface area. Case B records [wall integrity](./RESEARCH.md#6-wall-integrity) separately from device status. A view change is never an experimental change.
6. **Teardown is a display operation.** Label separated views "Illustrative spacing". Keep a scale and orientation on the assembled reference. Read dimensions, loads and transport from the original geometry at the current time, never across an artificial gap. Moving a cutout creates no simulated wound, new contact surface or change in inventory. In Case B, teardown is unavailable during capsule-only review and cannot reveal intentionally obscured evidence in the assisted view.

## 9. Non-functional requirements

Proposed acceptance targets, not measured performance or physiological accuracy.

| Category | Requirement |
| --- | --- |
| Performance | On the review desktop recorded with the test, at least 19 of 20 single-frame steps in a loaded reference scene update all visible readings within 250 ms. No real-time simulation claim. |
| Accessibility | Complete the desk exercise and teardown by keyboard alone, including moving and rotating a cutout without dragging. Provide visible focus, a labeled layer list, pause and step controls, labeled units and a text or table equivalent for every color-coded trace. Reduced motion switches directly between teardown stages. |
| Display | At 1280 x 800 desktop resolution, controls, labels and readings remain reachable without overlapping. |
| Reproducibility | Repeating a versioned reference comparison preserves displayed values, missing intervals and validity labels. Report numerical differences larger than the declared tolerance. |
| Privacy and security | No sign-in, personal data collection, telemetry, uploads, device connections or embedded credentials. Copying is explicit. |
| Cost and availability | No paid service or live network lookup is required to complete the supplied exercises once loaded. External citations open only on request. |

## 10. External dependencies

| Resource | Used for | Account / cost assumption | Fallback if unavailable |
| --- | --- | --- | --- |
| [Anatomy references and asset rights](./RESEARCH.md#1-source-audit) | Region names, scale and optional orientation geometry | No paid access assumed. Check each asset's terms and attribution. | Use a labeled original schematic for orientation; do not present it as measured geometry. |
| [Published observations](./RESEARCH.md#8-evidence-still-needed) | Context for mechanical and transport assumptions | No subscriptions required for the exercises. | Retain source identifiers, flag unverified claims and use only explicitly synthetic examples where evidence is missing. |
| Human reviewers | Challenge the evidence and assess the teaching exercise | Availability and budget unconfirmed. | Leave the corresponding review pending; do not substitute an automated pass. |

## 11. Definition of done (for the whole v1)

- [ ] Demonstrate every Must story and pass FR-01 through FR-21, including invalid inputs, missing evidence and recovery.
- [ ] Pause at a fold, peel to the mucosa and reverse. Lift out each cutout shape, separate the muscle layers, advance one frame and reassemble. At each sample, match the intact view's patch, measurements and balances. Reproduce a separated view from its observation record.
- [ ] Two independent reviewers each distinguish narrowing from shortening, identify an assumption and name one fact the [desk exercise](./RESEARCH.md#the-desk-exercise) cannot establish. Compare their explanations with those from an annotated still or video.
- [ ] Show both water and tracer balances, the zero-transfer control, the 1% boundary and a rejected over-limit example.
- [ ] Review all four enclosed-device scenes correctly after both views, including the unknown interval, with zero unsupported claims about needle movement or tissue outcome.
- [ ] A second reader reproduces a comparison unaided. Verify the section 9 targets, input provenance and reuse rights. Record what failed as well as what passed.

## 12. Open questions carried forward

These follow [concept section 9](./CONCEPT-IDEA.md#9-open-questions) in order. Owners are proposed roles, not confirmed appointments. The two-reviewer evidence check remains open: each reviewer should identify a decision the workbench could change and the evidence that would change it. Trace every input or mark it hypothetical; exclude unsupported predictions.

| ID | Question and interim boundary | Owner | Needed by |
| --- | --- | --- | --- |
| OQ-01 | What is hardest to learn from a static model or video? Compare explanations of narrowing and shortening first. | Project owner and educators | Before the teaching review |
| OQ-02 | Which records independently distinguish capsule roll, fold motion and enclosed-component state? Use the four synthetic scenes meanwhile. | Imaging reviewer | Before using any recorded event |
| OQ-03 | What receiving compartment is intended, and what distinguishes deposition, muscle involvement and full-wall breach? Keep these separate and unverified. | GI reviewer | Before any tissue-specific claim |
| OQ-04 | Which geometry, release history and physiological state match independent observations? Use a named synthetic case until matched. | Research lead | Before selecting reference inputs |
| OQ-05 | Is a paired pressure, motion and contact record available with known uncertainty? Without one, limit conclusions to the simulated comparison. | Biomechanics reviewer | Before claiming predictive value |
| OQ-06 | Which solute has compatible water-corrected measurements, and who will review them? Use a hypothetical tracer for now. | Transport reviewer | Before naming a real solute |
| OQ-07 | Who owns review, time and budget decisions? What would justify a separate integrity study? No such study is included. | Project owner | At specification review |

**Three decisions most likely to change scope:** obtain a sample record of observable motion (OQ-02), establish whether independent load data exist (OQ-05), and confirm review capacity and budget (OQ-07). If resources are limited, drop optional atlas geometry and recorded-event overlays first. Keep the capsule-free exercise, physical checks and explicit unknowns.

## Reviewer sign-off

- [x] Every `Must` story has at least one functional requirement.
- [x] Every functional requirement has testable acceptance criteria.
- [x] The data model covers everything the screens display.
- [x] Empty states, error states and edge cases are specified.
- [x] Non-functional requirements are realistic for the time and budget available.
- [x] Nothing here contradicts the approved concept.
- [x] Scope fits the stated constraints, or the reviewer has identified what to cut.

**Reviewer / date:** Project owner / 2026-12-23. **Verdict:** Approved.

**Reviewer notes:** The project owner approved version 0.2.0 for planning. The non-functional requirements are planning targets, not budget or schedule commitments. The seven questions in section 12 remain open. Approval does not certify the model or mark the v1 acceptance checks complete.
