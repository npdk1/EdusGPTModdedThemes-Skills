---
name: web-vfx
description: Design short, accessible interaction effects with deliberate motion paths, reliable state, and bounded resource usage.
---

# Motion and VFX for web interfaces

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. A complete brief or an Auto decision can move from plan to implementation in the same turn.

Use this guide for actions, switches, menus, loaders, and completion feedback. CSS, Web Animations, canvas, and GSAP can use the same functional state and effect contracts.

## 1. Match movement to purpose

| Task | Suggested motion | What to observe |
|---|---|---|
| Button activation | Small compression, ring, or a few strokes, around 180–320 ms. | Feedback appears where the action occurred. |
| Light/dark switch | Badge crosses a streak, settles, and lands with a small ring or sparks. | Badge, position, and accessible state agree. |
| Menu opening | Change the toggle glyph, slide the panel a little, and fade the backdrop. | Escape, focus, and scrolling still work. |
| Measurable task | Anticipation at the fill edge, a sweep, and a finish cue on completion. | Percent and ARIA reflect real progress. |
| Indeterminate task | Spinner, skeleton, or current stage with a status label. | Waiting state is understandable and cancelable where relevant. |
| Study, reading, or input | Brief fade or focus feedback. | The content stays stable and easy to read. |

An anime cue can use anticipation, impact, and settle. A small ease-out at the end of a switch can convey weight. Use theme-based color, shape, and intensity and give each action one visual focus.

## 2. Separate behavior from effects

- Use native buttons, switches, inputs, and dialogs or equivalent accessible patterns. Commit functional state in the action handler.
- Let the decorative layer respond to committed state or emitted events. Use `aria-hidden` and `pointer-events: none`.
- Derive the effect origin from the interaction. Use the control center for keyboard actions. Inside a modal, use its surface so the effect stays within the top layer.
- Use CSS for small cues, Web Animations for cancelable timelines, canvas for pooled particles, and GSAP for coordinated sequences.
- Bound effect duration and count. Stop canvas when particles are gone. Cancel timers, animations, observers, and listeners on unmount and when replacing a task.

## 3. Build a switch with travel and impact

```css
.switch {
  --travel: 0px;
  --fx-color: var(--action);
  position: relative;
  min-height: 44px;
}
.switch[aria-checked="true"] { --travel: 28px; }
.switch .knob { transform: translateX(var(--travel)); }
.switch .glint { display: none; pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .switch .knob { transition: transform 280ms cubic-bezier(.22,.84,.34,1.1); }
  .switch[data-hit] .glint { display: block; animation: glint 270ms ease-out both; }
}
@keyframes glint {
  0% { transform: translateX(-60%) skewX(-16deg); opacity: 0; }
  30% { opacity: .62; }
  100% { transform: translateX(60%) skewX(-16deg); opacity: 0; }
}
```

Clip the streak to the track and orient it toward the destination. Run the cue on interaction and keep hydration and external state synchronization quiet. Key animation instances or cancel previous runs to handle fast input. Honor reduced motion in both CSS and JavaScript.

Keep day and night art in the same switch so opacity can change smoothly. Give each decorative run its own ID and direction. On `animationend`, clean up the matching instance only. On a new click, compute the next mode from current state and reuse the control to preserve focus.

## 4. Build progress from actual work

Use two layers. The first exposes the value and label. The second renders optional visual feedback based on that state.

```ts
const openingMs = 1500;
const closeBeatMs = 320;

function finishHold(startedAt: number, reduced: boolean) {
  return reduced ? 0 : Math.max(closeBeatMs, openingMs - (performance.now() - startedAt));
}
```

Start loading when the flow starts, update from progress events, and set 100% once the work meets the product's definition of ready. For a short optional finish hold, complete the real work first. Let slow requests finish at their own pace, then play the short finish cue. Skip holds for actions that need immediate response.

- Use native `<progress value max>` or a fallback while a custom element registers.
- A custom meter needs `role="progressbar"`, a name, `aria-valuemin`, `aria-valuemax`, and a real `aria-valuenow` for determinate progress.
- For indeterminate progress, use a waiting label and omit `aria-valuenow` until a value exists.
- On cancel, abort the work and clear completion timers. Verify task identity in completion handlers.
- Keep the 100% label readable and close appropriately if the effect module loads late.

### Anime streaks for loaders and switches

| Phase | Shape | Bounds |
|---|---|---|
| Anticipation | Short silhouette compresses and opens at the fill edge. | Run once at the start and align to actual progress. |
| Travel | Diagonal streak and alpha-masked cel. | Reuse the mask with the correct direction and clip to the track or a narrow layer. |
| Landing | Tilted ring and small directional sparks. | Place at the switch destination or 100%, then fade. |

Choose a gesture per named work or character and design shape and movement together. Water Breathing can rise and curl, Bocchi's rhythm can flex in short notes, and Witch Hat Atelier can draw a circle in ink. Reuse the component and color contract. Sketch the sequence of poses, pauses, turns, and landing before choosing duration. Use distinct named flight and impact tracks. Tune color, intensity, and speed once the movement is clear.

| EdusGPT theme | Flight | Landing |
|---|---|---|
| Demon Slayer · Water | Dip, rise into a crest, and curl down | Follow the curl and flatten |
| Bocchi the Rock! | Compress and stretch three times in guitar rhythm | Two small beats |
| Jujutsu Kaisen · Lightning | Two discontinuous jumps with `steps(1,end)` | Two directional sparks |
| Witch Hat Atelier | Open an ink circle and roll along its edge | Rotate and expand through two poses |
| Gachiakuta | Tear diagonally, fold, and sweep low | Extend the horizontal cut |

Mirror horizontal travel and rotation for the two switch directions. Progress always runs forward. Load the same keyframe definitions in the document and Shadow DOM where both need them. Provide local fallback variables for missing or late styles.

For Default or open-ended references, use an original product-related glint, geometric stroke, or thin orbit with few particles and moderate brightness. EdusGPT's study themes use baseline intensity 0.36, anticipation 400–475 ms, and switch travel of 190 ms. Each theme has separate flight and impact tracks. A quick lesson load can present in about 1,500 ms and a slower load uses a 320 ms finish. The switch ring ends 120 ms after the streak duration. Keep decorative detail outside label and input text. [Alpha mask design](ICONS.MD)

## 5. Set a motion budget and honor reduced motion

- Favor transform and opacity for compositing. Limit animated blur, repaints, and long timelines on mobile.
- Share a canvas where many buttons use the same system. Use local layers for dialogs and small effects. Keep underlying controls interactive.
- Stop effects on route change or surface closure. Use `requestAnimationFrame` only while work remains.
- Respect `prefers-reduced-motion` in CSS and JavaScript. Preserve resulting state, progress, focus, and navigation. Omit decorative animation, particles, and presentation holds.
- Keep decoration separate from data clocks. A lesson marker uses playback time while a decoration follows its own short cue.

## 6. Apply Sakuga ideas

Sakuga uses controls with functional state and separate event-driven visual layers. Toggle examples use dash, impact, and glint. Progress examples use dust, speed lines, and completion. Choose primitives such as lines, rings, rays, and particles, or bring in a component when size, dependency cost, and license are appropriate. Keep license notices with distributed code. [Sakuga VFX upstream](https://github.com/finktheartist/sakuga-vfx)

EdusGPT uses CSS in the header switch, canvas for some actions, and a lightweight `sakuga-progress` custom element with Shadow DOM. Pin the upstream reference when reproducibility matters. [EdusGPT implementation](EDUSGPT.MD)

## 7. Verify effects

| Case | Check |
|---|---|
| Pointer, touch, and keyboard | Activate with pointer and Space or Enter. Check focus, state, and origin. |
| Desktop and mobile | At 390 px, try edge controls, popups, menus, and long labels. |
| Both switch directions | Capture the 0%, 30%, 60%, and 100% poses. Compare path and finish while preserving readable symbols and labels. |
| Progress | Test 0%, intermediate, and 100%, plus fast, slow, canceled, and missing module scenarios. |
| Reduced motion | Test before and during the effect. Check final state and removal of decorative holds. |
| VFX library failure | Block the effect script and verify the underlying action and navigation. |

Distinguish verification layers. Unit and DOM checks confirm state. HTTP checks confirm served assets. Observe timing and layout at the real viewport.

## Diagnose issues in the same turn

Record control, trigger, state before and after, motion, clipping, duration, cancellation, and reduced motion per effect. One input or task completion should create one matching cue. Check restored state on reload and correct overlay layers in drawers and dialogs.

| Symptom | Fix | Evidence |
|---|---|---|
| DevTools lists an animation but the screen is still | Inspect computed style, media query, theme selector, and keyframe scope. Check the Shadow DOM stylesheet if present. | Capture visibly different poses or a clip after an actual action. |
| Streak clips, leaks, or blocks input | Move it to the right surface, fix stacking and bounds, and use `pointer-events: none`. | Try an edge, modal, scroll, and touch. |
| Both directions move the same way, or land on the wrong side | Derive direction from the destination and resolve a motion profile per theme. | Compare equal progress points in both directions and two appearances. |
| Rapid input leaves stale effects or timers | Scope each run to an action ID, cancel old work, and clean up on close or unmount. | Toggle repeatedly, change routes mid-run, and try reduced motion. |
| Completion fires early or two bars appear | Use one value source and one main bar with a lifecycle-aware fallback. Finish only after work is ready. | Try fast, slow, failed, and canceled work. Compare displayed percent with ARIA. |

Measure actual routes and control sizes. If enlarging a clip, identify it as a crop of the real component. Compare silhouette, path, and rhythm at equal stops. Use automated assertions for state and captured frames for visible motion. [One-shot acceptance checks](ONE_SHOT.md)

## Prompt for the coding agent

> Read VFX.MD and inspect [flow]. Preserve functional state and focus, add a suitable interaction cue, and choose a short opening, impact, and finish. Reuse theme tokens. Verify reduced motion and fallback when art or scripts are unavailable. Report the viewports where the effect was observed.
