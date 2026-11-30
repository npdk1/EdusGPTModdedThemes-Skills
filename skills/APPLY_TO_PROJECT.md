# Adapt the EdusGPT reference to your project

EdusGPT shows how theme, icons, and VFX connect to a real interface. For every technique you borrow, identify its equivalent in the target project and a check you can perform there. [EdusGPT reference](EDUSGPT.MD) · [Skill entry point](SKILL.md)

## 1. Identify the three locations

| Location | How to find it | What to do there |
|---|---|---|
| Skill directory | Directory containing the invoked `SKILL.md`. Resolve its relative links here. | Read the workflow, selected design family, and closest example. |
| EdusGPT reference | `edusgpt_frontend/` in the GitHub bundle, when present. The standalone kit includes `EDUSGPT.MD` and links to the preview. | Read just the relevant implementation and use it to inform decisions. |
| Target project | The repo or app path designated by the user. If the workspace contains one clearly relevant project, use it. | Inspect, plan, edit, run, and verify here. |

In a monorepo, identify the package serving the requested route and any shared UI package first. If multiple projects fit, or only the reference is present, ask which path to use. If the user explicitly wants EdusGPT itself changed, work in the named EdusGPT checkout.

Start the plan with the **target path**, **route or control**, and **run command** found during inspection. Read its repository instructions. Use its package manager, router, layout, and token conventions.

## 2. Extract the principle and map it to a working control

These paths are relative to the EdusGPT reference. Find the corresponding files in the target rather than assuming the structure matches.

| Behavior in EdusGPT | Read in the reference | Adapt in the target |
|---|---|---|
| Apply light/dark tokens and restore them on reload | `src/lib/theme.ts`, `src/app/appearance.css` | Add role-based tokens to the existing theme layer or stylesheet entry. Use the existing preferences mechanism if persistence is in scope. |
| Preview a theme and apply it from one place | `src/components/site/ThemePicker.tsx` | Connect to the existing settings flow when a picker is required. For a fixed appearance, use the shared layout and components. |
| Resolve an icon by its role and fall back gracefully | `src/components/icons/ThemeArtwork.tsx`, `src/lib/appearance-artwork.ts` | Map the actual navbar, action, or status icon. Export artwork at the target's display sizes. |
| Animate a switch from real state | `src/components/site/ThemeSwitch.tsx`, `src/app/theme-switch.css` | Preserve the toggle's semantics and state source. Orient the animation toward the selected position. |
| Separate task progress from its finish effect | `src/components/motion/SakugaProgress.tsx`, `public/sakuga-vfx/progress.js` | Use a progress value when the total is measurable. For an action awaiting a response, show a pending state and play the finish cue after real success. |

Select only the rows that serve the brief. Adapt artwork, token names, navigation, and motion to the target site's brand and content. Preserve behavior, APIs, and data contracts. Keep attribution and license notices when reusing assets or code directly.

### Match the existing stack

- **Static HTML and CSS.** Add tokens to the stylesheet and use the existing markup. Use CSS or the site's JavaScript for lightweight interactions.
- **React, Vue, or Svelte.** Locate the layout, component, and existing state owner. Pass theme state through that mechanism.
- **CMS theme or storefront.** Work in the current templates, sections, and components. Preserve cart, authentication, and ordering controllers.
- **Shared design system.** Map the change to existing semantic tokens, the icon registry, and primitives. Test it in a consuming screen first.

A reference technique can look different in the target. EdusGPT's completion cue can become a short highlight on a cart badge after a successful add-to-cart response. Choose the artwork and duration for the new task.

## 3. Move from mapping to code

Write a row for each meaningful change. The paths below illustrate a static portfolio layout.

| Reference technique | Target location | Change | Evidence |
|---|---|---|---|
| Role-based page, text, focus, and action colors | `styles/main.css`, project CTA on `/` | Apply the portfolio palette through the existing tokens. | Title, link, and focus are readable at two viewport sizes. |
| Functional icons | `index.html`, case study links | Use distinct internal-link and external-link icons at the existing size. | Both kinds of link reach the correct destination by pointer and keyboard. |
| One short motion cue per action | `main.js`, mobile menu toggle | Play one cue on the menu while keeping focus and Escape behavior. | Open, close, toggle rapidly, and retry with reduced motion. |

Start with one slice that runs in the browser, then expand within scope. Test nearby flows, capture observations from the target, and report the conditions you checked. Judge the result against the target website's content and behavior. [One-shot prompts and acceptance criteria](ONE_SHOT.md) · [Planning](PLANS.md) · [Project examples](EXAMPLES.md)
