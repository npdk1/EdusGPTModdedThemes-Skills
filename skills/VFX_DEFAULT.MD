---
name: default-vfx-design
description: Design subtle motion for default and study-themed interfaces.
---

# Default VFX design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Pick a gesture for the task

Draw cues from the product and the control. A brief glint acknowledges a toggle, a small ring marks completion, and two geometric strokes suit a math tool. Keep reading and navigation stable.

| Theme | Path | Finish |
|---|---|---|
| Classic | Short straight glint | Small quickly fading ring |
| Math | Two angular strokes | Settle into a corner |
| Science | Thin orbital arc | Settle at a point of light |
| New variant | One task-related gesture | Low intensity and few layers |

## 2. Write a subtle sequence

Use a transition or a short keyframe sequence. Keep controls still at rest. The handler commits the next state immediately and runs the decorative layer separately.

```text
0%    rest position
30%   glint softly
60%   reach the destination within the control
100%  remove the decorative layer
```

EdusGPT's Default presets use a 0.36 intensity. The switch streak takes about 190 ms. The small finish ring uses the neutral palette and stays at the destination.

## 3. Connect to loaders and switches

- Use real task state, an accessible name, a fallback, and cancellation for progress.
- Orient the switch streak toward either mode and keep fallback icons.
- Use one local effect layer and clean it up afterward.
- Apply reduced motion in CSS and in JavaScript.

## 4. Size effects to the control

Use a small edge glint for progress and a slight settle for switches. Reserve tiny rings or sparks for meaningful actions. Measure asset bytes and favor CSS shapes for frequent actions. Use colors from the selected palette.

## 5. Acceptance and handoff

Verify the trigger, switch direction, and reduced motion on the live control. Compare two frames so motion is perceptible and text remains clear. [One-shot checks](ONE_SHOT.md)

- Try mouse, touch, keyboard, and blur.
- Read the 100% label during the completion cue.
- Simulate a slow load and rapid repeated input.
- Check reduced motion and behavior while scripts load.
- Document duration, intensity, clipping bounds, and interaction checks.

[Default themes](THEMES_SKILLS_DEFAULT.MD) · [Default icons](ICONS_DEFAULT.MD) · [Shared VFX guide](VFX.MD)
