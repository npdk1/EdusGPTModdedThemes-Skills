---
name: ai-studio-vfx-design
description: Design a shared VFX rhythm for five AI themes, with distinct paths and finishes based on each motif.
---

# AI VFX design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Pick a gesture for each set

Use a common pattern of anticipation, travel, landing, and fade. Give each theme an identifiable path and keep timing short, especially for switches and repeated actions.

| Theme | Path | Finish |
|---|---|---|
| ChatGPT | Interwoven arcs in motion | Soft ring close |
| Claude Code | Sideways pixel steps | Two square claws close |
| DeepSeek | Dip, then flip a tail upward | Two sonar ripples |
| Gemini | Single star opens and contracts | Two small rays fade near the endpoint |
| Grok | Open orbit advances through a diagonal cut | Silver stroke briefly holds and fades |

## 2. Use a shared timing structure

Name two tracks by theme ID for flight and impact. Use distinctive poses rather than extending the duration. In EdusGPT, AI switch streaks take roughly 215–265 ms and their finish layer is shared.

```text
0%    low anticipation
25%   start the signature gesture
55%   travel toward the destination
100%  fade or settle back to rest
```

Reuse the same interaction window and vary rotation, stopping point, and trajectory near the end. Effects inherit palette and state from the active control.

## 3. Connect to loaders and switches

- Progress reflects actual work and plays its final cue once the lesson is ready.
- Commit the switch state, then animate toward the new position. Crossfade badges and retain focus.
- Resolve keyframe names at root and progress host and load CSS into both relevant scopes.
- Reduced motion retains state and omits the decorative layer and hold.

## 4. Size effects to the control

Keep art inside the track, impacts near their destination, and text clear. Limit particle count. On a slow connection, verify that a missing cel only removes its visual layer. Keep a brief CSS glint as fallback.

## 5. Acceptance and handoff

Map each provider to a specific gesture. Compare both directions of the switch and the loader finish on actual controls. Inspect middle and ending poses, especially for palettes that look similar. [One-shot checks](ONE_SHOT.md)

- Review the 0/30/60/100% poses for all five sets.
- Verify distinct paths and comparable intensity.
- Try repeated switches, cancellation, reload, and reduced motion.
- Check Tab and Enter, touch, and switches inside the drawer.
- Document the cel source, track name, duration, and integration point.

[AI themes](THEMES_SKILLS_AI.MD) · [AI icons](ICONS_AI.MD) · [Shared VFX guide](VFX.MD)
