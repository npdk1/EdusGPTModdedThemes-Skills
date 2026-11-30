---
name: web-icons
description: Design and integrate functional glyphs and illustrated icons with readable silhouettes, theme-aware resolution, and fallbacks.
---

# Icon design for the web

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. A complete brief or an Auto decision can move from plan to implementation in the same turn.

Use this guide to build a coherent icon family or resolve theme-specific artwork. An integrated icon has a role, silhouette, asset, display contract, accessible name, and fallback.

## 1. Assign roles before drawing

| Role | Typical display size | Approach |
|---|---|---|
| Navigation | 20–28 px | Large silhouette, few details, and a menu label |
| Dense controls | 14–20 px | Compact glyphs with consistent weight |
| Prominent actions | 20–32 px | Colored illustration with consistent size and meaning |
| Status | 16–24 px | Shape and label communicate error, success, or warning |
| Brand, mascot, and covers | Actual container | Independent proportions and explicit fallbacks |

Start with real actions such as open, play, pause, create, save, search, close, and delete. Pair each ID with a real context. Distinguish similar roles by silhouette and keep familiar symbols for conventional controls. Separate the brand and mascot from glyphs so a theme change preserves action meaning.

## 2. Choose formats

- **SVG** works for sharp glyphs, CSS color inheritance, and multiple sizes. Reuse the existing icon component and spacing when available.
- **WebP with alpha** works for colored illustrations, themed badges, and shaded icons. Export at two or three times the display size when useful.
- **GIF or video** can serve longer mascot motion. Provide a static poster and a reduced-motion path. Button feedback can often use CSS and a glyph.
- **Cover images** should match card proportions. Specify intrinsic dimensions, `object-fit`, and `object-position` to avoid layout shifts.

Use existing project assets or create original artwork. Record source, usage terms, attribution, and distribution conditions when required. Measure the set on the home page, menu, and main content route before expanding.

## 3. Generate illustrated icons with ImageGen

1. Define four palette roles for shadow, midtone, highlight, and accent. Begin with four to eight representative icons.
2. Generate a transparent atlas with equal cells and clean gutters. Describe each object and its purpose. Generate opaque covers separately.
3. Find tile boundaries using transparency. Crop the visible area into a square canvas. Keep enough margin for glowing edges, gear teeth, and hair.
4. Export optimized assets and review every tile at its real size on light and dark backgrounds.
5. Preserve established silhouettes for secondary glyphs and grade them to the palette where appropriate. Retain edge contrast and recognizable status colors.

### Atlas generation prompt

> Create a 4 × 2 transparent sprite atlas for a study app. Eight centered isolated objects with exact equal cells, wide fully transparent gutters, and no grid lines. Each item keeps its entire silhouette inside the central 72% of a cell. Use crisp enamel edges and a [palette] cel-shaded treatment readable at 22 px. Top row from left to right: play badge, lesson notebook with pen, library books, quiz checklist. Bottom row: flashcards, search magnifier, day sun, night crescent. No text, faces, grid, watermark or background.

Record tile order in a manifest or crop tool. Correct an atlas with fake transparency before export. Verify alpha pixels and crop boundaries by placing each tile on contrasting backgrounds.

## 4. Define asset resolution and fallback

Keep semantic IDs independent of theme names. A component can call an asset resolver and pass an accessible name to its containing control.

```ts
const iconFiles = {
  library: "library.webp",
  quiz: "quiz.webp",
  play: "player.webp",
} as const;

type IconName = keyof typeof iconFiles;

function iconSources(name: IconName, appearance: string) {
  const file = iconFiles[name];
  return {
    src: appearance === "classic"
      ? `/icons/${file}`
      : `/icons/themes/${appearance}/${file}`,
    fallback: `/icons/${file}`,
  };
}
```

Validate the appearance against registered IDs before deriving URLs. On image error, attempt the fallback once and stop if the fallback is already in use. Set width, height, and `object-fit: contain` at the component to preserve size when the URL changes.

```html
<button type="button" aria-label="Play lesson">
  <img src="/icons/player.webp" width="24" height="24" alt="" draggable="false">
</button>
```

Use `alt=""` for decorative icons in labeled controls. Give meaningful standalone imagery descriptive alt text. Load only the active icon group and lazy-load covers below the viewport.

## 5. Design day and night badges

Create two faces with the same axis and visual weight. Use a sun disc and a crescent moon to distinguish modes. Add ripples, flames, scanlines, or folds according to the appearance. Position and image communicate state, and the button retains its accessible name. Use a motif related to a named anime. For an open brief, derive original day/night shapes from the product and keep them clear at 22 px.

### Motion cels

Generate a separate alpha atlas for skill streaks. Give each theme its own tile and stable name, including themes with the same element. Leave transparent space around the main stroke and secondary fragments. Crop to a landscape frame, check the silhouette at 54 px, and use it as a CSS mask. Keep the badge and decorative cel separate. Coordinate pose, rotation, and timing with the motion guide. A missing cel should allow the badge, progress, and fallback finish cue to render. [Motion sequencing](VFX.MD)

## 6. Mascots and covers

- Keep silhouette, perceived size, and baseline stable across frames. Constrain both dimensions when placing a mascot.
- Use static posters for previews and load motion when it is needed or requested.
- Keep the subject inside a safe area for card crops. Use real DOM text or render educational content programmatically to control localized characters and equations.
- Check GIF frame rate and duration, fallback cover, and character readability in thumbnails.

## 7. Verify the icon system

- Compare 16, 22, and 32 px samples in both modes. Inspect pairs with similar roles and each affected state.
- Verify registry URLs, file presence, format, dimensions, alpha, fallback, and duplicate IDs.
- Load once on a slow connection and inspect shifts, placeholders, and switching. Check deployed requests for new assets.
- Measure initial assets and gallery bytes. Resize or adjust priority when over budget.
- Record sources and attribution. For recognizable IP, distinguish original illustration, reference character, and applicable usage terms.

## Diagnose issues in the same turn

Inventory each affected `role → control → state → theme → asset → fallback`. Check real navigation, open/close, search, play/pause, and error controls. Specify both day/night assets and their shared display box. Include drawers, open menus, tooltips, and dialogs where they share the icon system.

| Symptom | Fix | Evidence |
|---|---|---|
| Blurry or illegible at small size | Enlarge the silhouette or simplify details. Adjust padding and export at an appropriate density. | Compare against its neighbors at the actual size and on relevant backgrounds. |
| Two glyphs are easily confused | Redraw the ambiguous silhouette and keep familiar semantics and accessible names. | Capture both with their labels and exercise the controls by keyboard. |
| Fake transparency or clipped outline | Regenerate or correct the affected tile. Inspect edge alpha on light and dark. | Decode the final asset and inspect 16/22/32 px where relevant. |
| Old art persists after switching | Fix the active resolver, appearance ID, or public path. | Apply the actual theme and observe the requested URL. |
| Broken assets cause a blank slot or shift | Keep dimensions, use a role-appropriate fallback, and limit retries. | Block the main asset in development and test switching and reload. |

After a fix, compare the icon against the intended sample and retest base and fallback cases. Deliver the mapping, exported files, and evidence from real controls. [One-shot acceptance checks](ONE_SHOT.md)

## Prompt for the coding agent

> Read ICONS.MD. Inventory the current icon slots. Keep their roles and labels, design [set] in [palette], and export by stable ID. Integrate a fallback, verify the changed icons at 16–32 px in both modes, and update the project's reuse notes.

[Theme system](THEMES_SKILL.MD) · [Motion guide](VFX.MD) · [EdusGPT reference](EDUSGPT.MD)
