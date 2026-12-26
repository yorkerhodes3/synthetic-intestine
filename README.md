# Synthetic Intestine

**[Open the interactive workbench](https://yorkerhodes3.github.io/synthetic-intestine/)** · [Phone preview](./review/mobile-workbench.png) · [Full-screen preview](./review/mobile-full-screen.png) · [Imaging-to-OR research](./concepts/scene-replay/RESEARCH.md) · [JSON examples](./concepts/scene-replay/RESEARCH.md#6-two-json-messages)

A 3D anatomy workbench for following a fold in the proximal jejunum. The current review build is **capsule-free**. It calculates two changes in length from scripted geometry, not from a physiological model of muscle or tissue strength.

## Run locally

Use a current browser with WebGL 2. The review configuration for detailed work is Windows, Edge, 1280 x 800 or larger. With Node.js 22.12+ and npm, run from the project folder:

```powershell
npm ci --ignore-scripts
npm run build
npm run preview
```

Open [the local workbench](http://127.0.0.1:4183/). If dependencies and the build already exist, only the last command is needed. Press Ctrl+C in the serving terminal to stop it. The preview serves `dist` only and refuses to take over another listener's port. Use `npm run dev` for development on port 5173.

The first package restore needs a registry or a populated npm cache. The built app loads assets from loopback, including fonts and license notices, and runs without external access. It has no sign-in, telemetry, patient files, persistent session data or device connection. Only deliberate clicks on external citations open sites outside the workbench.

## First minute

1. Start in **Exterior**. Click the title to locate the region. Pick a white marker or choose a fold below the model. Drag to rotate and scroll to zoom.
2. Choose **Fold 03** and **Combined motion**. Drag the chart to **3.00 s**. Relative to frame zero, the ring is 20% narrower around its circumference and the distance along the axis between A and B is 5% shorter. These are teaching examples.
3. Switch between **Lumen**, **Lengthwise** and **Cross-section**. The sample and fold stay selected. Return to **Exterior**. Select, hide or isolate a layer in the inspector.
4. Select **Peel**, then **Next** three times to expose the lining. Reverse with **Back**. Select **Ring** or **Window**, then **Explode**. Drag the cutout, Shift-drag to turn it, or use the X, Y and Turn fields. The dashed cutout edge starts **off**. Use **Outline** beside the shape controls to show it independently of labels and measurement markers. Reloading resets it to off.
5. Advance one frame with **Next frame** in the playback bar. Read the values, then **Reassemble**. The readings must stay at that new frame. Teardown spacing is illustrative; no measurement comes from the artificial gap.
6. Try **Camera only**. The view changes without a change in either measured length. **Evidence** explains sources and assumptions. **Observation** pauses the scene and lets you copy a local text snapshot.

Use Tab to reach the controls and Enter to activate buttons. With the model focused, arrow keys rotate, +/− zoom and Home restores the camera. Space plays or pauses when the model is focused. The timeline and teardown sliders have separate keyboard controls. Escape closes a dialog.

**Full screen** is the expand icon next to **Reset camera**. It gives the model the entire screen, keeping the region map, views, camera controls and Play/Pause available. Use **Exit full screen** or Escape to return to the inspector and timeline without resetting your work. If the browser disallows full screen, the model fills the browser window instead.

**On a phone:** Open the [public workbench](https://yorkerhodes3.github.io/synthetic-intestine/) and tap the teal expand icon at the bottom right of the model. Drag with one finger to rotate, pinch or spread two fingers to zoom, and tap a white marker to follow another fold. Lift both fingers before starting a new drag. In tall portrait views the intact exterior turns to fit the screen; this changes only the framing. Swipe outside the model to scroll the desk.

**Parallel research:** [What can one moving fold tell us?](./RESEARCH.md#9-constraints-on-one-moving-fold) examines camera visibility, muscle tension and stiffness. [Microscopy](./RESEARCH.md#10-what-microscopy-adds) distinguishes a fold from villi and the cell surface. The [scene replay concept](./concepts/scene-replay/CONCEPT-IDEA.md) and [imaging-to-OR study](./concepts/scene-replay/RESEARCH.md) explore a synthetic handoff and [interchangeable readers for different machines](./concepts/scene-replay/RESEARCH.md#8-one-review-interface-for-different-machines). The current **Observation** button copies text, including the outline setting; it does not import or export JSON.

## Teaching comparison (T-020)

**Facilitator only.** Use the [blank M1 teaching packet](https://yorkerhodes3.github.io/synthetic-intestine/review/M1-REVIEW.pdf) with the [public workbench](https://yorkerhodes3.github.io/synthetic-intestine/) at 1280 x 800 or larger. For offline review use the [local packet](./M1-REVIEW.pdf) and [desktop build](http://127.0.0.1:4183/). The [M0 brief](./M0-REVIEW.pdf) is for the earlier evidence review. Test two people separately. Print one blank page 4 per person or save private copies outside the repository. Show only the current page or desk, not the whole packet, this guide or the answer key.

| Order | First aid, then test | Second aid, then test |
| --- | --- | --- |
| Person 1 | Still (page 1), then X (page 2) | Replay, then Y (page 3) |
| Person 2 | Replay, then X (page 2) | Still (page 1), then Y (page 3) |

1. Agree on equal study time for both aids and record it. For the replay start fresh in **Exterior**, **Combined motion**, **Fold 03**. Rewind, compare 0.00 and 3.00 s, then choose **Ring**, **Explode**, **Next frame** and **Reassemble**. Let the reviewer inspect **Evidence**. Do not demonstrate the single-motion test cases.
2. Put the aid away. Present only the corresponding test sheet. Have the reviewer explain each pair from the two lengths and the image, identify an assumption and an unknown, and describe what happened to the study fold on reassembly. Record each answer immediately on page 4, including uncertainty. Give no feedback until both sets are recorded.
3. Compare the explanations with the [facilitator key](./BACKLOG.md#t-020-teaching-comparison). Note errors corrected or introduced and whether the still sufficed. Keep names, identifying details and completed forms out of the project. See the [comparison rationale](./RESEARCH.md#independent-ai-reviews).

## Verify a change

```powershell
npm test
npm run build
npm run test:browser
```

The browser suite uses installed Edge on Windows and Playwright's Chromium on other systems. On those systems, run `npx playwright install chromium` if the browser is absent. Tests serve the production bundle on `127.0.0.1:4193`, independently of the review preview. They check offline interactions, keyboard and pointer control, mobile touch emulation, full screen, reassembly against an untouched frame, failure recovery and loaded step timing. For rollback, serve a previously passing `dist` directory separately; do not merge assets from different builds.

The [specification](./SPECIFICATION.md) and [plan](./PLAN.md) describe later milestones. Passive mechanics, capsule behavior, water and tracer transport, and closed-device interpretation are not implemented in this release. No strength, contact force, absorption, safety or efficacy can be inferred from the illustration.

## Publish for review

After verifying the revision, run [Publish workbench](https://github.com/yorkerhodes3/synthetic-intestine/actions/workflows/pages.yml) manually on `main`. A push alone does not redeploy the site. GitHub Pages serves the built app, the two phone previews and the blank [M0 evidence](https://yorkerhodes3.github.io/synthetic-intestine/review/M0-REVIEW.pdf) and [M1 teaching](https://yorkerhodes3.github.io/synthetic-intestine/review/M1-REVIEW.pdf) packets. The [scene replay draft](./concepts/scene-replay/CONCEPT-IDEA.md) and research are readable on GitHub. Keep the supplied source survey and completed reviews out of the public repository.
