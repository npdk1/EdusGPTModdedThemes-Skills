---
name: ai-studio-icon-design
description: Create five AI-inspired icon sets with a shared role system and distinctive motifs.
---

# AI icon design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan then implement in the same turn.

## 1. List icons by role

Use brand, play, create, library, quiz, and flashcards as the core set. Keep tile order, dimensions, and functional labels consistent. Vary motifs, material, and mascots.

| Theme | Icon detail | EdusGPT mascot |
|---|---|---|
| ChatGPT | Interwoven porcelain loops | Monochrome Blossom-inspired robot with a green accent |
| Claude Code | Square eyes and orange pixel legs | Clawd-inspired pixel crab |
| DeepSeek | Cobalt forked tail | Blue whale and bubbles |
| Gemini | Gradient four-point sparkle | A single star with a small face |
| Grok | Broken ring and silver diagonal | Orbital ring with a highlight |

## 2. Create atlases with a shared structure

Use consistent perspective and outline weight. Design one artwork set for each motif, with character and corner ornaments that can carry into sample covers. Keep cels independent of functional icons.

> Create a transparent 3 × 3 atlas of nine original objects readable at 22 px. Row one has a mascot and two ornaments. Row two has a play crest, lesson player, and create notebook. Row three has books, a checklist, and flashcards. Use this theme's motif and palette throughout.

## 3. Export the assets

- Use safe margins and clean alpha around each tile.
- Export WebP with shared rendered dimensions across themes.
- Combine the motif with a sun or moon to identify mode at small sizes.
- Use education-themed covers and static posters.

## 4. Integrate with the code

```text
illustrated-icons/themes/ai-deepseek/brand.webp
illustrated-icons/themes/ai-deepseek/player.webp
illustrated-icons/mode-switch/ai-deepseek-day.webp
illustrated-icons/mode-switch/ai-deepseek-night.webp
sakuga-vfx/art/ai-deepseek.webp
```

Resolve assets by registered ID. When a control already names the role, use `alt=""` on its image. Use a base asset on error. Keep cels as alpha masks so their colors follow the current mode.

## 5. Acceptance and handoff

Choose one readable visual cue per provider from permitted references. Compare thumbnails first. Keep the app's brand placement and functional labels consistent when switching. [One-shot checks](ONE_SHOT.md)

- Compare all five sets at 16, 22, and 32 px on both backgrounds.
- Test broken assets, repeated toggles, and preview near a viewport edge.
- Match static and animated versions of each mascot.
- Verify asset hashes, dimensions, alpha, and public paths.
- Document each file's role and the palette to support another theme.

[AI themes](THEMES_SKILLS_AI.MD) · [AI VFX](VFX_AI.MD) · [Shared icon guide](ICONS.MD)
