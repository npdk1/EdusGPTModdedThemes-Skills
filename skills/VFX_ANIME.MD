---
name: anime-vfx-design
description: Choreograph anime-specific effects with distinct poses, paths, impacts, and fades.
---

# Anime VFX design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Choose each series' gesture

Extract a recognizable motion from the reference. Record the opening pose, travel, directional change, and finish before picking colors. Define separate flight and impact tracks for each theme, including themes that share an element such as water.

| Motif | Path | Finish |
|---|---|---|
| Demon Slayer · Water | Dip, rise into a crest, then curl downward | Rounded ripple flattens |
| Jujutsu Kaisen · Lightning | Two deliberate stepped jumps | Sparks in two directions |
| Bocchi | Three stretches in guitar rhythm | Two short bounces |
| Witch Hat Atelier | Unfurl an ink circle and roll forward | Rotate and fade at the center |

## 2. Write the motion sequence

Separate silhouette, keyframes, and color. Reuse the component with distinct `flight` and `impact` poses. Use `steps(1,end)` for a deliberate jump. Add intermediate poses for a curling wave, opening ink stroke, or bending leaf.

```text
0%    anticipate at the origin
32%   show the signature pose or start a direction change
62%   connect the streak with the target
100%  fade and remove the decorative layer
```

Use these stops as a starting point and choose different values for each gesture so themes remain distinct at the same playback speed.

## 3. Connect to loaders and switches

- Keep progress text, fill, and ARIA tied to actual work. Treat the cel as a separate layer.
- Commit mode on activation and mirror the streak toward its destination. A new input replaces the old motion. Keep both badges in the same control.
- Load keyframe definitions in the document and Shadow DOM when both use them.
- With reduced motion, remove decorative movement and preserve interaction, state, and progress.

## 4. Size effects to the control

Make the cel readable in a narrow track. Limit brightness near the progress label and toggle. Keep impacts small for frequent actions. For fast work, use only a short optional finish hold. For slower work, finish from actual status and limit the final cue.

## 5. Acceptance and handoff

Plan three to five poses for each anime before picking easing. Compare themes on the same control. When two tracks only differ in color, change path, impact, or middle rhythm. [One-shot checks](ONE_SHOT.md)

- Compare the 0%, 30%, 60%, and 100% poses across themes.
- Try both switch directions, repeated input, and appearance changes mid-session.
- Verify progress at 0/50/100, cancellation, late modules, and fallback.
- Check 390 px and desktop while observing control, label, and timeline.
- Include the source, cels, and applicable license notices.

[Anime themes](THEMES_SKILLS_ANIME.MD) · [Anime icons](ICONS_ANIME.MD) · [Shared VFX guide](VFX.MD)
