---
name: anime-icon-design
description: Create icons, mascots, day/night badges, and motion cels tied to an anime theme's motif.
---

# Anime icon design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. List icons by role

Start with brand, play, create, library, quiz, and flashcards. Keep recognizable shapes and add anime cues in the contours, wings, or decorative details. Give assets stable IDs so palette and atlas changes preserve role resolution.

| Size | What should be recognizable |
|---|---|
| 16 px | Silhouette and main function |
| 22–24 px | Anime motif and light/dark state |
| 32 px | Outline, object, and glow |
| Lesson cover | Character, educational subject, and ongoing action |

## 2. Create an atlas per theme

Draw new assets with a coordinated light/dark palette. Use transparency for icon and mascot atlases and opaque backgrounds for covers. Document tile order and motif for repeatable exports. Keep the skill streak in a separate alpha cel named for its theme ID.

> Create a 3 × 3 atlas of compact anime-inspired silhouettes, each centered in its own cell with wide transparent gutters. Row one contains a mascot and two ornaments. The next two contain a play crest, lesson player, create notebook, library, quiz, and flashcards. Make the shapes distinguishable at 22 px and keep text out of the art.

## 3. Export the assets

- Crop to alpha, center in the canvas, and leave margin for hair, leaves, curls, and sparks.
- Export WebP at two to three times the display size. Check alpha and tile count.
- Match the visual weight of the day/night badges along the switch axis.
- Constrain both dimensions of GIF frames and supply reduced-motion posters.

## 4. Integrate with the code

```text
illustrated-icons/themes/<id>/player.webp
illustrated-icons/mode-switch/<family>-day.webp
illustrated-icons/mode-switch/<family>-night.webp
sakuga-vfx/art/<id>.webp
mascot/<id>/teaching.webp
```

Preserve display size when URLs change. Images in already-labeled buttons use `alt=""`. Try the base icon once on error and retain the control's accessible label. Put themed sources in the registry. Use `mask-image` to take cel color from CSS.

## 5. Acceptance and handoff

Compare each theme in the same menu slot and primary action. Match the series motif to the functional silhouette. If a pair only differs by color or the details disappear at small size, refine the shapes before exporting the atlas. [One-shot checks](ONE_SHOT.md)

- Inspect the actual images in light mode, dark mode, and on mobile.
- Simulate a missing icon, a missing poster, and a late cel.
- Compare similar roles such as quiz and flashcards.
- Verify exported files, dimensions, alpha, GIF durations, and sources.
- Validate each deployed asset URL.

[Anime themes](THEMES_SKILLS_ANIME.MD) · [Anime VFX](VFX_ANIME.MD) · [Shared icon guide](ICONS.MD)
