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

**Parallel research:** The [scene replay concept](./concepts/scene-replay/CONCEPT-IDEA.md) proposes a JSON snapshot for a second viewer. Its [imaging-to-OR study](./concepts/scene-replay/RESEARCH.md) compares surgical system inputs and shows a synthetic MRI/ultrasound handoff between rooms. The current **Observation** button copies text, including the outline setting; it does not import or export JSON.

## Teaching comparison (T-020)

This is the next review, not a result. Two people should independently compare page 1 of [the annotated still](./M0-REVIEW.pdf) with the replay. Give each aid equal time, alternating which is seen first. Do not show the first-minute answer key above during the comparison.

For each aid, ask the reviewer to explain the difference between narrowing around the wall, shortening along it and a viewpoint change. Use the same landmarks. For a fresh example, a facilitator can choose another fold and show the model with the control names and chart covered until the explanation is recorded. Then uncover the readings to check it.

Record each explanation separately, including one assumption, one unknown and any error corrected or introduced by the replay. Check whether the person follows the same fold after reassembly. If the still already suffices, report that rather than assuming the interaction helped. Keep personal information out of the project. See [the comparison rationale](./RESEARCH.md#independent-ai-reviews) and [backlog](./BACKLOG.md#m1-one-fold-five-layers).

## Verify a change

```powershell
npm test
npm run build
npm run test:browser
```

The browser suite uses installed Edge on Windows and Playwright's Chromium on other systems. On those systems, run `npx playwright install chromium` if the browser is absent. Tests serve the production bundle on `127.0.0.1:4193`, independently of the review preview. They check offline interactions, keyboard and pointer control, mobile touch emulation, full screen, reassembly against an untouched frame, failure recovery and loaded step timing. For rollback, serve a previously passing `dist` directory separately; do not merge assets from different builds.

The [specification](./SPECIFICATION.md) and [plan](./PLAN.md) describe later milestones. Passive mechanics, capsule behavior, water and tracer transport, and closed-device interpretation are not implemented in this release. No strength, contact force, absorption, safety or efficacy can be inferred from the illustration.

## Publish for review

After verifying the revision, run [Publish workbench](https://github.com/yorkerhodes3/synthetic-intestine/actions/workflows/pages.yml) manually on `main`. A push alone does not redeploy the site. GitHub Pages serves the built app, the two phone previews and the [blank review packet](https://yorkerhodes3.github.io/synthetic-intestine/review/M0-REVIEW.pdf). The [scene replay draft](./concepts/scene-replay/CONCEPT-IDEA.md) and research are readable on GitHub. Keep the supplied source survey and completed reviews out of the public repository.
