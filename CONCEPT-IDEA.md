# CONCEPT-IDEA: Synthetic Intestine

*Imagine a teaching skeleton with removable organs. Now imagine being able to pause one of those organs mid-contraction, look inside it and measure what changed.*

| Field | Value |
| --- | --- |
| Status | Approved for specification |
| Author | Project owner, with AI drafting assistance |
| Reviewer(s) | Project owner; independent scientific review not recorded |
| Created / last updated | 2026-12-23 / 2026-12-23 |
| Project | [yorkerhodes3/synthetic-intestine](https://github.com/yorkerhodes3/synthetic-intestine) |
| Basis | [Source review and physical reasoning](./RESEARCH.md) · [Ethical Tech CoLab concept template](https://github.com/Ethical-Tech-CoLab/project-startup-guide/blob/main/templates/CONCEPT-IDEA.md) |

**Intended use:** A digital workbench for observation and learning at a desk, long before any work with a live subject. The small intestine is the object of study. A passive capsule and an active capsule with an enclosed needle are two ways to explore it. The proposed comparisons, audiences and targets are inferred, not results or commitments.

## 1. One-sentence pitch

**Synthetic Intestine** lets researchers take apart a digital small intestine, watch it move and compare how its layers stretch and squeeze around a capsule before touching real tissue.

## 2. The problem

An anatomy model shows where the muscle layers are. A video shows them moving together. What is hard to see in either is how much of a shape change comes from muscle contraction, how much from passive stretch and how much from the contents pushing back.

A capsule camera can show a fold brushing the lens. A pressure recording can show a contraction. Neither tells us how hard the wall pressed on the capsule, how much it stretched, or whether dissolved material crossed the lining. Treating these observations as interchangeable can send a team looking for the wrong cause of a failed delivery.

This is more than a measurement inconvenience. In [eight people studied in the upper jejunum](https://doi.org/10.1111/j.1365-2125.1994.tb04309.x), net water movement reversed direction without a corresponding significant change in the mean permeability of three test compounds. And a [published computer model](https://doi.org/10.1080/10717544.2025.2607779) found differences in concentration at the lining while explicitly allowing **no absorption**. A convincing picture of material reaching the wall can be consistent with none crossing it.

## 3. Who it is for

| Audience | Decision they face | How they might use the work |
| --- | --- | --- |
| Primary: a researcher learning how the bowel behaves | What could explain the movement I see? | Inspect a segment with and without a capsule and replay the difference. |
| Capsule researcher | Is the next missing measurement motion, contact load, release or transfer? | Compare two runs and name the observation that would distinguish explanations. |
| Secondary: GI physiology and biomechanics collaborators | Does the explanation agree with what their instruments actually measure? | Challenge a trace against an independent observation. |
| Decision-maker: project lead and independent reviewers | Is a more complex model worth funding? | Examine the evidence and reasons to stop. No sponsor is assumed. |

## 4. The idea

**Show the whole route; test the physics in one short section.** An anatomical map locates the duodenum, jejunum and ileum. Zoom into the proximal jejunum, just beyond the duodenum, the region identified in the supplied survey. This is a synthetic adult segment, not a reconstruction of an individual.

**Start without a capsule.** Rotate the segment, peel back the layers and follow one fold through a contraction. Pause to compare narrowing around the bowel with shortening along it. Hiding a layer changes the view, not the physics. To study a different assumption, replay the same starting scene with that one change clearly labeled.

**The first question is about learning:** Can the researcher explain a visible change, distinguish what was measured from what was simulated, and name an observation that would settle a remaining uncertainty?

### Case A: Passive capsule and intact lining

1. The researcher selects one smooth, passive capsule in a partly filled segment. They see the inside, a cutaway through a fold and a lengthwise view on the same clock. Each shows the same moving wall, with a scale and a distinction between observed and estimated quantities.
2. They compare a traveling squeeze with a mixing pattern. Only the coordination of muscle activity changes. The wall can stretch, shorten, press against the capsule and spring back. The capsule can pause, reverse or leave. Its path is not prescribed.
3. They pause at a fold and compare the load on the capsule, the stretch of the wall and the time dissolved tracer spends next to the lining. They check separate accounts for water and tracer. With an impermeable lining for that tracer, there must be zero transfer, even if the lining is covered in it.
4. They leave with one decision: which missing observation would change the interpretation? If a simpler calculation explains the evidence just as well, keep it. If the measurements cannot distinguish explanations, report that.

Osmosis concerns water, not passage of the capsule. Whether a released substance crosses an intact lining depends on the substance and the lining.

### Case B: Active capsule with an enclosed needle

The bowel can carry the capsule even if the capsule operates an internal mechanism. **Can we tell which way the capsule faces relative to the same moving patch of tissue, and what evidence would show whether muscle or the full wall was crossed?** Neither the direction of travel nor an apparent pause answers that question.

1. Replay a synthetic scene with the needle enclosed. The capsule rolls without advancing. In a second scene, a fold moves past a still capsule. Compare the capsule view with a cutaway that follows the tissue. Mark any interval where the orientation of the enclosed component is unknown.
2. Review any documented device event on a separate timeline. Distinguish evidence of needle movement from evidence of a deposit within the wall, involvement of the main muscle layers, a breach of the outer surface and leakage. One does not prove the others.
3. Compare what a reviewer can conclude with and without the cutaway. If the evidence shows only contact, the result is **wall integrity unknown**, not a delivery or safety verdict.

Crossing muscle is a research question, not an assumed requirement for uptake. A full-thickness defect is a potentially life-threatening perforation. [The active-capsule review](./RESEARCH.md#active-capsule-with-an-enclosed-needle) explains why tensile strength alone cannot predict it.

## 5. What success looks like

Proposed milestones run from human approval, not from today. These are research goals, not measured results or clinical accuracy limits.

| Signal | How measured | Draft target | By when |
| --- | --- | --- | --- |
| The model can be challenged | Two reviewers name a decision and the evidence that would change it. Audit inputs, units, region and loading state. | All inputs traced or labeled hypothetical; drop predictions without independent comparison data. | Before specification |
| Motion is not mistaken for delivery | Review the [four synthetic replays](./RESEARCH.md#active-capsule-replay-check) against their known states. | Correctly distinguish relative motion or uncertainty in all four; zero unsupported claims of needle movement or tissue outcome. | First active-case review |
| Nothing disappears | Check separate water and tracer balances, including exits and zero-transfer controls. | At most 1% imbalance for each nonzero inventory; no transfer at a sealed boundary. | First numerical demonstration |
| The workbench teaches something | Two reviewers independently explain a [capsule-free replay](./RESEARCH.md#the-desk-exercise) and its source labels. | Both distinguish narrowing from shortening, identify one model assumption and name one fact the replay cannot establish. | First anatomy demonstration |

## 6. Explicitly out of scope (for now)

- No full-length mechanical simulation, patient-specific twin, clinical decisions or assessment of procedure efficacy.
- Case B covers orientation and interpretation of documented outcomes, not choosing a needle direction, triggering the device or predicting penetration. No clinical safety, dose or systemic exposure claim.
- No new human, animal or tissue study, patient uploads, or redistribution of scans or footage.

**Beyond this project:** The research premise is that extensive, separate studies of porcine intestines and donated human intestines after death would precede any consideration of live-subject research. [What tissue evidence could add](./RESEARCH.md#what-tissue-evidence-could-add) is distinct from what the workbench teaches. Neither completing the model nor comparing it with specimens would establish safety or efficacy in a living person.

## 7. Constraints and realities

**Time and money:** Unset. Start with published observations; no paid data, equipment or staffing assumed. **Skills:** Review needs anatomy, mechanics, transport and numerical verification. **Rules:** Check rights per asset, keep identifiable data out, provide readable traces alongside visuals and require separate ethics and safety review for any change in use. The missing [measurement evidence](./RESEARCH.md#8-evidence-still-needed) limits the claims more than the rendering does.

## 8. Alternatives considered

| Option | When it is preferable |
| --- | --- |
| Keep using papers, video and a scale drawing | Enough for orientation or to identify an evidence gap. |
| Use a simple fluid and tracer balance | Preferred if local motion does not change the decision. |
| Use a closed capsule stand-in with no working needle | Preferred for isolating what can be learned from motion and contact alone. |
| Replay recorded wall motion or use an existing capsule test rig | Good for repeatable comparisons; imposed motion alone cannot reveal how the capsule changes that motion. |

## 9. Open questions

- [ ] Which relationship is hardest to learn from a static organ model or a video, and does the workbench make it easier to explain?
- [ ] Which records can distinguish capsule rotation, motion of the local wall and the state of the enclosed needle?
- [ ] What is the intended receiving compartment? What independent evidence distinguishes a deposit in tissue, muscle involvement and full-thickness loss of integrity?
- [ ] Which capsule geometry, release history and physiological state can be matched to usable independent data?
- [ ] Is a paired human pressure, wall-motion and contact record available with known uncertainty? If not, what smaller claim is useful?
- [ ] Which reference solute has compatible water-corrected measurements? Who can review the interpretation?
- [ ] Who owns the review, time and budget decisions? What evidence would justify a separate wall-integrity study?

## 10. Assumptions

- **High risk:** An interactive, load-bearing model teaches more than an annotated video. If reviewers learn just as much from the video, use the simpler approach.
- **High risk:** Capsule and wall orientation can be distinguished in the available observations. If not, show the competing interpretations rather than selecting one.
- **High risk:** One segment can answer a useful question without knowing the whole gut's motion. If plausible end conditions reverse the result, narrow or stop.
- **Moderate risk:** A passive tracer is useful before a specific formulation is chosen. Its results do not transfer automatically to another substance.

## Reviewer sign-off

- [x] The problem is real and stated independently of a solution.
- [x] The audience and decision are specific.
- [x] Success is measurable.
- [x] The exclusions genuinely limit the first case.
- [x] The risky assumptions and reasons to stop are clear.
- [x] Open questions are recorded and assigned or explicitly deferred.

**Reviewer / date:** Project owner / 2026-12-23. **Verdict:** Approved.

**Reviewer notes:** Approval recorded at the project owner's direction to begin [SPECIFICATION.md](./SPECIFICATION.md). The seven research questions are [carried forward](./SPECIFICATION.md#12-open-questions-carried-forward) rather than marked answered. The two-reviewer evidence check in section 5 remains due at specification review. This decision does not validate the model or authorize a build, experiments or deployment.
