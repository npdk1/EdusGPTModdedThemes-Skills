---
name: default-theme-design
description: Design an original, restrained default theme around the product's main tasks, with readable light and dark palettes.
---

# Default theme design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Start from how the product is used

Record the main task, typical lighting, session length, and audience. For long reading sessions, favor neutral surfaces, comfortable typography, and stable contrast. Subject variants can use ruler marks for Math and orbital arcs for Science.

| Area | Suggested default |
|---|---|
| Background | Neutral, with distinct panel levels |
| Primary action | One consistent accent in both modes |
| Decoration | One original motif and minimal texture |
| Navigation | Predictable labels and placement |

## 2. Build two palettes

Choose page, surface, ink, muted, action, on-action, and glint. Check regular text at 4.5:1, plus secondary text on panels and focused buttons. Keep the same hierarchy in dark mode with readable type. Preserve shared error, warning, and success colors.

Classic might use cool white surfaces with a thin blue border in light mode and charcoal panels with light text in dark mode. The same structure should read clearly in both modes.

## 3. Define the integration contract

```yaml
id: classic
family: default
motif: original thin glow ring
approval: follow the system preference when no preference is saved
assetSet: classic
motion: { flight: skill-flight-classic, impact: skill-impact-classic }
```

Use a stable ID and a default for invalid saved values. Keep appearance, color mode, and preview separate. Header, menu, and settings read from one committed state.

## 4. Balance artwork and content

- Use original icons with clear silhouettes and few accents.
- Keep reading surfaces still. Play motion at the point of interaction.
- Differentiate variants with a subtle glint, two geometric strokes, or a small ring.
- Check narrow mobile layouts, long localized labels, and hit areas.

## 5. Acceptance and handoff

Inspect a representative screen and menu in both modes. Measure text contrast and inspect functional icons and focus using final computed colors. Settle palette and spacing before expanding. [One-shot checks](ONE_SHOT.md)

- Both modes meet contrast and focus requirements.
- Preferences restore after reload and have a fallback when storage is unavailable.
- Content stays clear with missing artwork or VFX scripts.
- Reduced motion, keyboard, and touch work.
- Document the palette, asset registry, and how to extend the theme to other routes.

[Default icons](ICONS_DEFAULT.MD) · [Default VFX](VFX_DEFAULT.MD) · [EdusGPT architecture](EDUSGPT.MD)
