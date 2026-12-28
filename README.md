# Synthetic Intestine

**[Open the interactive workbench](https://yorkerhodes3.github.io/synthetic-intestine/)** · [Fly-through](https://yorkerhodes3.github.io/synthetic-intestine/?view=fly-through) · [Microscopy](https://yorkerhodes3.github.io/synthetic-intestine/?view=microscopy) · [Mechanics](https://yorkerhodes3.github.io/synthetic-intestine/?view=mechanics) · [Imaging-to-OR research](./concepts/scene-replay/RESEARCH.md) · [JSON examples](./concepts/scene-replay/RESEARCH.md#6-two-json-messages)

A 3D anatomy workbench for following a fold in the proximal jejunum. The **capsule-free** desk opens with the scripted M1 illustration. Choose **Mechanics** to compare two calculated wall responses in the [public workbench](https://yorkerhodes3.github.io/synthetic-intestine/) or [local build](http://127.0.0.1:4183/). All material inputs are synthetic. Neither mode measures human tissue strength.

## Run locally

Use a current browser with WebGL 2. The review configuration for detailed work is Windows, Edge, 1280 x 800 or larger. With Node.js 22.12+ and npm, run from the project folder:

```powershell
npm ci --ignore-scripts
npm run build
npm run preview
```

Open [the local workbench](http://127.0.0.1:4183/). If dependencies and the build already exist, only the last command is needed. Press Ctrl+C in the serving terminal to stop it. The preview serves `dist` only and refuses to take over another listener's port. Use `npm run dev` for development on port 5173.

The first package restore needs a registry or a populated npm cache. The built app loads assets from loopback, including fonts, license notices and the four rodent reference images, and runs without external access. It has no sign-in, telemetry, patient files, persistent session data or device connection. Only deliberate clicks on external citations open sites outside the workbench.

## Take a closer look

**[Try the integrated camera locally](http://127.0.0.1:4183/?view=camera).** Press **Play both**. The lengthwise view shows a scripted **Undulating wave** and a live view inside the same moving segment. Select the inset or **Lumen** to look through the lens. **Overview** returns to the prior projection without resetting the camera. The [first-person shortcut](http://127.0.0.1:4183/?view=fly-through) opens the same tool enlarged. Both links start paused.

- **Tissue:** use the bottom timeline, motion selector, speed and Play. The original **Combined motion** remains the default on a fresh desk. In Mechanics, the bottom timeline follows the calculated run instead.
- **Camera:** choose **Fly-through** from any projection. It starts camera travel unless reduced motion is enabled. The camera rail has its own play, speed, stops and slider. Scrubbing either clock pauses only that clock. **Play both** starts any stopped clock; **Pause both** holds both. Opening a dialog pauses both.
- **Position:** drag the marker in Exterior or Lengthwise, or use **To fold** to move to the tracked ring. Moving the camera never selects a new measurement ring. A dashed marker in Cross-section is a projection; the feed reports its distance from the selected slice. **View cone** shows the lens field, not a guarantee that tissue is visible.
- **Lens:** Guided travels 60 mm of the reference axis with three close passes and a turn back. Try Centerline or Wall detail. Drag, pinch or scroll in the enlarged view to look around or zoom without changing the overview. The **X** at the top right of the camera controls closes the camera without stopping tissue playback or exiting full screen.

The inset and **Look through** show the same display cuts. In **Lengthwise**, choose **Centerline** to see the open half. Switch to **Exterior** for a whole tube. At Fold 03, put the camera at 22 mm and try **Window**, **Ring** and **Reassemble** without moving it. The lining and its villi leave the opening together. **Peel** leaves the lining in place unless you hide it. **Cross-section** remains a reference slice, not a cut through the whole segment.

Detached pieces stay in the overview. The camera shows the space they leave, not a change in the physics. Measurements still come from the intact sample. See [how the two views correspond](./RESEARCH.md#shared-mucosa-and-inspection-camera).

**[Microscopy reference](https://yorkerhodes3.github.io/synthetic-intestine/?view=microscopy).** Exit full screen to find **Microscopy** below **Teardown** in the inspector. In Mechanics, choose **Layers & teardown** first. On a phone, scroll below the timeline. Choose **Wall**, **Villus**, **Collagen** or **Brush border**. Select a printed number or its key to locate a structure. Pan by dragging or using the arrow keys. Zoom with the wheel, pinch or +/−, and use **Fit image** or Home to reset. Opening the atlas pauses both clocks. Closing it returns to the same inspection.

These are [four real rodent jejunum micrographs](./RESEARCH.md#microscopy-atlas) from M. Dykstra, National Toxicology Program, *Rodent Ultrastructure Atlas*, figures 6–9. They are separate fields, not zoom levels of the synthetic model. The ruler is approximate and follows each source bar. The images cannot establish human layer strength.

## First minute

1. Start in **Exterior**. Click the title to locate the region. Pick a white marker or choose a fold below the model. Drag to rotate and scroll to zoom.
2. Choose **Fold 03** and **Combined motion**. Drag the chart to **3.00 s**. Relative to frame zero, the ring is 20% narrower around its circumference and the distance along the axis between A and B is 5% shorter. These are teaching examples.
3. Switch between **Lumen**, **Lengthwise** and **Cross-section**. The sample and fold stay selected. Return to **Exterior**. Select, hide or isolate a layer in the inspector.
4. Select **Peel**, then **Next** three times to expose the lining. Reverse with **Back**. Select **Ring** or **Window**, then **Explode**. Drag the cutout, Shift-drag to turn it, or use the X, Y and Turn fields. The dashed cutout edge starts **off**. Use **Outline** beside the shape controls to show it independently of labels and measurement markers. Reloading resets it to off.
5. Advance one frame with **Next frame** in the playback bar. Read the values, then **Reassemble**. The readings must stay at that new frame. Teardown spacing is illustrative; no measurement comes from the artificial gap.
6. Try **Camera only**. The view changes without a change in either measured length. **Method → Evidence** explains sources and assumptions. **Observation** pauses the scene and lets you copy a local text snapshot.

Use Tab to reach the controls and Enter to activate buttons. With the model focused, arrow keys rotate, +/− zoom and Home restores the camera. Space controls tissue playback in the overview and camera travel when looking through the lens. The camera, timeline and teardown sliders accept arrow keys independently. Escape closes a dialog, exits full screen or steps back from the lens.

**Full screen** is the expand icon next to **Reset camera**. It gives the model the entire screen, keeping the region map, views, camera controls and Play/Pause available. Use **Exit full screen** or Escape to return to the inspector and timeline without resetting your work. If the browser disallows full screen, the model fills the browser window instead.

**On a phone:** Open the [public workbench](https://yorkerhodes3.github.io/synthetic-intestine/) and tap the teal expand icon at the bottom right of the model. Drag with one finger to rotate, pinch or spread two fingers to zoom, and tap a white marker to follow another fold. Lift both fingers before starting a new drag. In tall portrait views the intact exterior turns to fit the screen; this changes only the framing. Swipe outside the model to scroll the desk.

**Parallel research:** [What can one moving fold tell us?](./RESEARCH.md#9-constraints-on-one-moving-fold) examines camera visibility, muscle tension and stiffness. [Microscopy](./RESEARCH.md#10-what-microscopy-adds) distinguishes a fold from villi and the cell surface. The [scene replay concept](./concepts/scene-replay/CONCEPT-IDEA.md) and [imaging-to-OR study](./concepts/scene-replay/RESEARCH.md) explore a synthetic handoff and [interchangeable readers for different machines](./concepts/scene-replay/RESEARCH.md#8-one-review-interface-for-different-machines). The current **Observation** button copies text, including the outline setting; it does not import or export JSON.

**[Microscopy comparison (two-page PDF)](./review/fold-comparison.pdf)** · Compare the folds in one jejunal section with the five synthetic layers. The second page shows why a fold marker does not always identify the thickest part of the core. Run `node .\review\fold-profile.js` to reproduce the [measurements and limits](./RESEARCH.md#t-069-fold-comparison). This separate anatomy review is not a teaching aid for T-020.

## Method and AI usage

Choose **Method** in the top bar. [Evidence](http://127.0.0.1:4183/?view=method) follows the current mode: the scripted illustration or the linked-ring calculation. [Guide](http://127.0.0.1:4183/?view=method#guide) walks through the controls. Opening Method pauses both clocks. **Workbench**, Escape or browser Back returns to the same inspection. A direct link opens with a fresh desk.

Use **Browse all sources** in Evidence to open the [source library](http://127.0.0.1:4183/?view=method#sources). Search by author, keyword, identifier or DOI, or expand a topic. Escape clears a nonempty search before leaving Method. Each entry explains how the reference was used and where the claim stops. Tables, figures and releases stay with their related work; link counts are not study counts. The [nine starting publications](http://127.0.0.1:4183/?view=method#sources-survey), review packets, model checks, microscopy credits and separate scene-replay research are available from either mode. The notes and index work offline; original sources open online.

When adding a citation, update the [source catalog](./src/scenes/sources.js) with its context and exact locator. `npm test` checks the public references in the research and project documents against that catalog. The supplied survey itself remains outside the public build.

[AI Usage](http://127.0.0.1:4183/?view=method#ai-usage) reports development through [e164344](https://github.com/yorkerhodes3/synthetic-intestine/commit/e164344ae2e0f9b82ef281bd7300ab62d6f22edf), including its publication checks. It excludes building the receipt itself. As in [Earth Titans](https://yorkerhodes3.github.io/earth-titans/methods.html#glance), the list-price equivalent is not a bill. Request durations can overlap. Electricity and water are scenarios, not meter readings. Running the workbench makes no AI calls.

**Download JSON** saves the [aggregate receipt](./review/usage-data.json) offline. `npm test` checks the prices, totals and resource arithmetic without a private database. The [receipt builder](./review/usage.py) uses [Ethical Tech CoLab Usage Calc at the pinned revision](https://github.com/Ethical-Tech-CoLab/usage-calc/tree/0bba3cb28e3e581cc8467443a47ac40515c111c0). Only on an authorized source machine, with that checkout and Python 3.8+:

```powershell
python -B .\review\usage.py --usage-calc C:\path\to\usage-calc --ledger "$HOME\.copilot\session-store.db" --check
```

This reads one local ledger in read-only mode and checks the fixed completion window for this repository or checkout. To refresh a later release, update the release and time boundaries, omit `--check`, review the aggregate JSON and rebuild. Never add a session database, raw events, chat text or private identifiers to the site.

## Teaching comparison (T-020)

**Facilitator only.** Use the [blank M1 teaching packet](https://yorkerhodes3.github.io/synthetic-intestine/review/M1-REVIEW.pdf) with the [public workbench](https://yorkerhodes3.github.io/synthetic-intestine/) at 1280 x 800 or larger. For offline review use the [local packet](./M1-REVIEW.pdf) and [desktop build](http://127.0.0.1:4183/). The [M0 brief](./M0-REVIEW.pdf) is for the earlier evidence review. Test two people separately. Print one blank page 4 per person or save private copies outside the repository. Show only the current page or desk, not the whole packet, this guide or the answer key.

| Order | First aid, then test | Second aid, then test |
| --- | --- | --- |
| Person 1 | Still (page 1), then X (page 2) | Replay, then Y (page 3) |
| Person 2 | Replay, then X (page 2) | Still (page 1), then Y (page 3) |

1. Agree on equal study time for both aids and record it. For the replay start fresh in **Exterior**, **Combined motion**, **Fold 03**. Rewind, compare 0.00 and 3.00 s, then choose **Ring**, **Explode**, **Next frame** and **Reassemble**. Let the reviewer inspect **Method → Evidence**. Do not demonstrate the single-motion test cases.
2. Put the aid away. Present only the corresponding test sheet. Have the reviewer explain each pair from the two lengths and the image, identify an assumption and an unknown, and describe what happened to the study fold on reassembly. Record each answer immediately on page 4, including uncertainty. Give no feedback until both sets are recorded.
3. Compare the explanations with the [facilitator key](./BACKLOG.md#t-020-teaching-comparison). Note errors corrected or introduced and whether the still sufficed. Keep names, identifying details and completed forms out of the project. See the [comparison rationale](./RESEARCH.md#independent-ai-reviews).

## Try the calculated comparison

1. Choose **Mechanics** in the top bar (the pulse icon on a narrow phone). Keep **Fold 03** and drag the timeline to **3.00 s**. The two runs share one cursor. At the same 100 Pa applied pressure the baseline radius is **11.11 mm** and the stiffer ring's is **10.53 mm**. The table gives the effective bore radius; the folded 3D display illustrates the relative change, not the absolute bore.
2. Select **Stiffer** or **Baseline** above the readings to choose the displayed run. Choose a trace below the model. A stretch of 1 means unchanged, less than 1 means shorter. Change folds or try **Layers & teardown**; hiding a layer does not remove its mechanical contribution.
3. Switch **Circular** and **Longitudinal** on. At 3.00 s the axial stretch is 0.90. The common applied load is still 100 Pa, but the local pressures are now **139.1 and 127.6 Pa**. Choose **Dry** and compare. The strip shows liquid occupancy in the selected run, not a map of wet tissue. The dry control has no liquid; it can still have an imposed pressure difference.
4. Choose **10 N/m only** to inspect a single run. Try **2× stiffness + load** to see the two changed inputs rejected. With a valid pair, choose **Missing at 3 s**. Step back to 2.95 s for the last valid reading. **Reset** restores the passive pair at time zero. Choose **Mechanics** again to return to the illustration.

Open **Method → Evidence** for the assumed law and **Observation** for the selected sample, inputs, units and limits. The six-second runs are calculated locally. Scrubbing reads stored samples; looping restarts the example rather than continuing fluid flow across runs.

## Offline mechanics checks

**[Can shape alone tell us the tension? (one-page PDF)](./review/ring-comparison.pdf)** Compare two ideal rings under equal pressure, then see why two changes can hide behind the same radius. This is the passive limit used in Mechanics, not part of the M1 teaching test.

```powershell
node .\review\ring-comparison.js
node .\review\segment-check.js
```

The [first check](./review/ring-comparison.js) prints the scripted F03 landmark readings, the [passive example](./RESEARCH.md#passive-ring-check) and the reason a two-input change is rejected. The [second](./review/segment-check.js) repeats the [coupled model](./RESEARCH.md#linked-ring-comparison) with finer time and space steps and alternative restraints. A failed tolerance or ordering reversal produces a nonzero exit. The output is a local report, not a replay or device instruction.

Across [16 paired scenarios](./RESEARCH.md#numerical-challenge), refining the grid and time step changed hoop stretch by less than 0.001505 (limit 0.002). No resolved stiffness ordering reversed. This checks the calculation, not whether the model predicts a person's tissue response.

**Next local experiment:** `node .\review\passive-capsule.js` runs [static passive-body controls](./RESEARCH.md#passive-capsule-controls) for displaced space, clearance and opposing loads. It does not move a capsule or change the workbench.

## Verify a change

```powershell
npm test
npm run build
npm run test:browser
```

The browser suite uses installed Edge on Windows and Playwright's Chromium on other systems. On those systems, run `npx playwright install chromium` if the browser is absent. Tests serve the production bundle on `127.0.0.1:4193`, independently of the review preview. They check offline interactions, keyboard and pointer control, mobile touch emulation, full screen, reassembly against an untouched frame, failure recovery and loaded step timing. For rollback, serve a previously passing `dist` directory separately; do not merge assets from different builds.

The [specification](./SPECIFICATION.md) and [plan](./PLAN.md) describe later milestones. Capsule behavior, water exchange across the wall, tracer transport and closed-device interpretation are not implemented. No strength, contact force, absorption, safety or efficacy can be inferred from this comparison.

## Publish for review

After verifying the revision, run [Publish workbench](https://github.com/yorkerhodes3/synthetic-intestine/actions/workflows/pages.yml) manually on `main`. A push alone does not redeploy the site. GitHub Pages serves the built app, the two phone previews, the blank [M0 evidence](https://yorkerhodes3.github.io/synthetic-intestine/review/M0-REVIEW.pdf) and [M1 teaching](https://yorkerhodes3.github.io/synthetic-intestine/review/M1-REVIEW.pdf) packets, and the [microscopy](https://yorkerhodes3.github.io/synthetic-intestine/review/fold-comparison.pdf) and [passive ring](https://yorkerhodes3.github.io/synthetic-intestine/review/ring-comparison.pdf) comparisons. The [scene replay draft](./concepts/scene-replay/CONCEPT-IDEA.md) and research are readable on GitHub. Keep the supplied source survey and completed reviews out of the public repository.

### Portfolio and social previews

[Portfolio Kit](https://github.com/yorkerhodes3/portfolio/tree/kit-v0/kit) reads [portfolio.json](./portfolio.json) and three complete workbench captures: [camera](./.portfolio/fold-camera.webp), [wall layers](./.portfolio/wall-layers.webp) (default) and [pressure comparison](./.portfolio/ring-comparison.webp). The [record check](./.github/workflows/portfolio.yml) validates changes on pull requests. The portfolio owner reviews inclusion separately at the next catalog refresh.

The [website card](./public/og-image.png) is a 1200 × 630 Open Graph and X preview. For the repository link, upload the [1280 × 640 GitHub card](./.github/social-preview.png) under **Settings → General → Social preview**. Both use the workbench's actual Fold 03 peel at 3.00 s, with the interface omitted and Wayfinder typography added. No patient imagery or micrographs are used.

To refresh the images, use a local [portfolio checkout](https://github.com/yorkerhodes3/portfolio) with its dependencies installed. Run from this project, then inspect both cards and all three captures before review. Ordinary site builds use the checked-in assets and need no portfolio checkout.

```powershell
npm run build
node .\review\portfolio.js 'C:\path\to\portfolio'
npm run build
node "$env:TEMP\portfolio-kit.mjs" check
```

Download the current check command following the [portfolio-record skill](./.github/skills/portfolio-record/SKILL.md). Keep only public site assets in [public](./public/); Vite copies this directory into the release.
