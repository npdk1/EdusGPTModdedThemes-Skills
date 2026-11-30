---
name: web-themes
description: Design multiple appearances with light and dark palettes, previews, persistence, coordinated assets, and measurable acceptance checks.
---

# Theme systems for web products

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. A complete brief or an Auto decision can move from plan to implementation in the same turn.

Use this guide to add light and dark modes, create distinct appearances, or package reusable themes. The examples use HTML, CSS, and JavaScript. React, Vue, Svelte, and multi-page applications can share the same token and state contracts.

## 1. Keep appearance and color mode independent

| Preference | Example | Scope |
|---|---|---|
| Color mode | `light`, `dark` | Surfaces, brightness, contrast, and native controls |
| Appearance | `classic`, `ocean`, `atelier` | Brand palette, icons, images, density, patterns, and VFX |
| Preview | `draftAppearance`, `previewMode` | A gallery subtree with its own temporary settings |

Give each appearance two palettes where both modes are supported. A predominantly black theme can use black text in light mode and black surfaces in dark mode. Preserve IDs when labels change and resolve old or unsupported IDs to the product default.

## 2. Define shared semantic tokens

Assign each token a **role** before choosing colors. Components consume the roles and the theme supplies the values.

| Example tokens | Uses |
|---|---|
| `--page`, `--surface`, `--surface-raised` | Background, cards, menus, and dialogs |
| `--ink`, `--muted`, `--border` | Primary text, secondary text, and separators |
| `--action`, `--on-action`, `--action-hover` | Primary control, its label, and hover |
| `--focus`, `--positive`, `--negative` | Focus and semantic feedback |
| `--glint`, `--fx-shape`, `--fx-duration` | Decorations and motion |
| `--skill-cel`, `--skill-energy`, `--skill-light` | Streak shape, accent, and highlight shared by switch and loader |
| `--panel-radius`, `--font-ui`, `--font-title` | Corner radius and typography |

Set typography, radius, and spacing deliberately. Verify glyph coverage for supported languages. Allow warm and cool variants while preserving colors that communicate warning, error, and success.

```css
:root,
[data-preview] {
  --page: #edf3f8;
  --surface: #fff;
  --ink: #173149;
  --muted: #40586c;
  --action: #135b87;
  --on-action: #fff;
  --focus: #176c9d;
  --border: #bacbd8;
}
:root[data-theme="dark"],
[data-preview][data-preview-mode="dark"] {
  --page: #101b27;
  --surface: #192a3a;
  --ink: #f0f8ff;
  --muted: #bdd2e1;
  --action: #93d9ff;
  --on-action: #10202d;
  --focus: #9bddff;
  --border: #456172;
}
:is(:root[data-appearance="ocean"], [data-preview="ocean"]) {
  --glint: #b9eff0;
  --panel-radius: 1rem;
}
:root { color-scheme: light; }
:root[data-theme="dark"] { color-scheme: dark; }
.card { color: var(--ink); background: var(--surface); border: 1px solid var(--border); }
.primary { background: var(--action); color: var(--on-action); }
.primary:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
```

With Tailwind, map CSS variables to utilities and define a dark variant from the root attribute. Reuse markup across appearances. Cover menus, selected and hover states, secondary text, disabled controls, and errors.

## 3. Apply the theme before first paint

Use saved preference, then system preference, then the application default. Set root attributes before first paint. Hydrate the provider from the same logic and synchronize switches.

```html
<script>
(() => {
  const root = document.documentElement;
  let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let appearance = "classic";
  try {
    const savedTheme = localStorage.getItem("product.theme.v1");
    const savedAppearance = localStorage.getItem("product.appearance.v1");
    if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
    if (["classic", "ocean", "atelier"].includes(savedAppearance)) appearance = savedAppearance;
  } catch {}
  root.dataset.theme = theme;
  root.dataset.appearance = appearance;
})();
</script>
```

With CSP, use a nonce or bootstrap file permitted by the repo. Restore only registered IDs. If storage is unavailable, allow preference changes for the current session. Subscribe to system changes if the product follows them until the user saves an explicit choice.

## 4. Build the gallery and switch

- Use a radio group for a short list and organized previews for a larger catalog.
- Preview a title, supporting copy, action, image, and both modes. Scope preview variables to its subtree.
- Initialize a draft from the current choice. Commit on Apply and return focus to the trigger on cancel, close, or Escape.
- Use a real button, a stable accessible name, `role="switch"`, and `aria-checked`. Test Space, Enter, focus visibility, and a 44 px touch target where the design calls for it.
- Synchronize all switches through the same provider or store. Position, day/night artwork, and color communicate current mode. Omit decorative motion for reduced motion.
- Give black themes differentiated surfaces and borders. Check sticky headers, dialogs against backdrops, and compact actions.
- For named anime or characters, specify each theme's motif, silhouette, path, and finish. Use shared mask and color contracts. Compare motions at equal time stops and place metadata where both document CSS and Shadow DOM can consume it. For Default, use an original mark and a subtle motion tied to the product. [Motion sequences](VFX.MD)

## 5. Write a brief for one appearance

```yaml
id: ocean
label: { vi: "Biển sâu", en: "Deep sea" }
light: { page: "#edf3f8", surface: "#ffffff", ink: "#173149", action: "#135b87", onAction: "#ffffff" }
dark: { page: "#101b27", surface: "#192a3a", ink: "#f0f8ff", action: "#93d9ff", onAction: "#10202d" }
assets: { iconFamily: "tides", cover: "ocean-study.webp", switchDay: "tides-day.webp", switchNight: "tides-night.webp" }
motion: { motif: "long curling wave", chargeMs: 720, switchMs: 270, intensity: 0.72, reducedMotion: "update state immediately" }
```

Choose a visual language that works across screens. Prioritize brand, navigation, key artwork, empty states, and loaders. Reuse the icon family when it fits. Save asset sources and export instructions so sizes can be reproduced. [Icon and asset guide](ICONS.MD) · [Motion guide](VFX.MD)

## 6. Verify the theme

| Area | Checks |
|---|---|
| Contrast | Regular text meets 4.5:1, large text meets 3:1, and boundaries and focus indicators are visible. Check blended surfaces and hover states. |
| State | Light, dark, default and new appearances, language changes, reload, and unavailable storage. |
| Layout | At 320 px, 390 px, and desktop, dialogs scroll, long text wraps, and artwork has a fallback. |
| Assistive technology | Check control names, switch state, selection state, and focus order. |
| Release | Validate image URLs, run the build, open real routes, and confirm deployed theme state. |

Measure final computed colors after blending. Check decorative images at the actual display size. Where the repo has theme tests, cover ID mappings, root attributes, persistence, and missing assets. Mark a blocked visual check when a browser is unavailable.

## Validate one running slice before expanding

Make one row per appearance with ID, palettes, icon family, VFX motif, and affected routes. Try the slice through the actual picker or control. Inspect the shell, category drawer, and one content screen. Expand after the palette reads on real surfaces, icons resolve to the correct roles, and each effect responds to its trigger.

- If only preview colors work, inspect root, draft, and mode selectors. Compare computed styles and try cancel and apply.
- If reload loses the appearance, inspect bootstrap, persistence, and fallback for invalid or old IDs.
- If themes look alike, compare the same layout and viewport. Choose motif, color roles, icon shapes, and paths per ID.
- If a drawer differs from the page, inspect token inheritance in portals or dialogs. Capture them beside the same themed page.
- Without a browser, run the build and available path and token checks. Mark the missing visual observation BLOCKED.

[Prompt templates and acceptance criteria](ONE_SHOT.md)

## Prompt for the coding agent

> Read THEMES_SKILL.MD, ICONS.MD, and VFX.MD. Inventory the open project's token, state, and asset systems. Add [appearance] for [audience] in two modes with a gallery preview, persistent controls, and fallbacks. Preserve functional APIs. Reuse the project's icon and motion interfaces. Verify contrast, 390 px, desktop, keyboard, reduced motion, and the build before handoff.

[See the EdusGPT implementation](EDUSGPT.MD)
