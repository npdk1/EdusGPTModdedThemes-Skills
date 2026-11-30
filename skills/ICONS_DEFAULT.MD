---
name: default-icon-design
description: Create a lightweight, original default icon set with clear roles across light and dark surfaces.
---

# Default icon design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. List icons by role

Assign IDs to brand, play, create, library, quiz, and flashcards. Each icon has one purpose, a legible silhouette, and consistent stroke weight. Derive the shape family from the product, such as geometry, orbital paths, or folded paper.

| Size | What should be recognizable |
|---|---|
| 16 px | Basic function |
| 22–24 px | Active or inactive state |
| 32 px | Distinctive details of the icon family |
| Lesson cover | Subject and main action |

## 2. Create an original atlas

Use a restrained palette and transparent background. Leave clear margins for icons next to text. Use a suitable glyph library for small controls and add colored illustrations at prominent locations.

> Create a transparent 3 × 3 atlas of nine standalone shapes, without text: a learning mark, play button, create notebook, library books, checklist, flashcards, sun, crescent moon, and thin orbital arc. Keep stroke weight consistent and check readability at 22 px.

## 3. Export the assets

- Crop to alpha and preserve even margins.
- Export colored art as WebP. Keep vector glyphs where CSS color inheritance matters.
- Balance the visual weight of sun and moon to keep the switch centered.
- Provide a static poster for animated status images.

## 4. Integrate with the code

```text
illustrated-icons/player.webp
illustrated-icons/mode-switch/classic-day.webp
illustrated-icons/mode-switch/classic-night.webp
illustrated-icons/mode-switch/math-day.webp
illustrated-icons/mode-switch/science-night.webp
```

Keep inherited component dimensions. Give the control an accessible name and decorative images `alt=""`. If a day/night badge fails, use the base icon for that role. The registry can use the base set when a variant lacks an asset.

## 5. Acceptance and handoff

Start with a menu icon, a primary action, and a status icon. Compare role clarity at the actual display size, verify the resolved URL after changing modes, then expand on the shared grid. [One-shot checks](ONE_SHOT.md)

- Inspect both backgrounds and long text labels.
- Check icons next to buttons and in a compact menu.
- Test missing art, hover, and focus.
- Check for unused files and broken deployed URLs.
- Document source, IDs, rendered sizes, and licenses.

[Default themes](THEMES_SKILLS_DEFAULT.MD) · [Default VFX](VFX_DEFAULT.MD) · [Shared icon guide](ICONS.MD)
