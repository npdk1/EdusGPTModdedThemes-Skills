---
name: anime-theme-design
description: Design anime-inspired web themes with light and dark palettes, coherent artwork, and motion derived from each series.
---

# Anime theme design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Choose the motif and scope

Record the series, character, or scene, the product's purpose, one main motif, and where it appears. Bocchi suggests guitar rhythm for a music study space. Witch Hat Atelier suggests ink, paper, and spell circles. Distinguish two themes from the same series with secondary motifs, such as a sail in daylight and a compass at night.

| Area | Design decision |
|---|---|
| Primary motif | Which detail identifies the series? |
| Color roles | Which colors serve page, text, action, and effects? |
| Artwork scope | Which slots need icons, covers, mascots, or motion cels? |
| Motion range | Which actions need a finish cue and which surfaces should stay quiet? |

## 2. Build two palettes

Choose page, surface, ink, muted, action, on-action, and glint. Light and dark share a visual identity and have their own contrast relationships. Drive text and surfaces with theme tokens. Maintain at least 4.5:1 for regular text and a visible focus indicator in both modes.

Demon Slayer · Water can use light blue paper and a dark blue CTA in light mode, then navy surfaces and brighter blue actions in dark mode. Reserve waves and foam for the loader and keep lessons readable.

## 3. Define the integration contract

```yaml
id: demon-tide
family: anime
motif: wave crest and foam
approval: preview both modes before applying
assetSet: demon-tide
motion: { flight: skill-flight-demon-tide, impact: skill-impact-demon-tide }
```

Register the ID in the existing family. Let one provider drive the logo, menu, switches, content, and assets. Keep appearance, mode, and preview draft separate. Preserve the ID when a display label changes.

## 4. Balance artwork and content

- Place anime details in badges, the hero, sample covers, or localized effects.
- Keep navigation structure and action labels consistent.
- Coordinate the icon pair, palette, mascot, and streak. Check a 22 px icon and a full-size cover.
- Preview both modes, then check lessons, the library, and narrow mobile layouts.

## 5. Acceptance and handoff

Compare themes at the same screen and mode. Verify that icons, covers, and VFX resolve from the right ID. Compare similar palettes side by side. [One-shot checks](ONE_SHOT.md)

- Each registered ID has assets, tokens, localized labels, and both modes.
- Preview supports cancel, apply, and focus restoration.
- Each theme has a readable motif and motion path. Lesson text stays legible.
- Check fallback, reduced motion, and deployed asset paths.
- Record artwork sources and usage terms before distributing reference assets.

[Anime icons](ICONS_ANIME.MD) · [Anime VFX](VFX_ANIME.MD) · [EdusGPT architecture](EDUSGPT.MD)
