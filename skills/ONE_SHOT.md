# Deliver a frontend redesign in one turn

Use this workflow to ship theme, icons, and VFX integrated into the target project. A brief can proceed when it defines the goal, identifies or delegates the scope, and resolves material design choices. Test, fix, and retest before reporting the result. [Skill entry point](SKILL.md) · [Planning and conditional questions](PLANS.md)

Identify the target repository before planning. Read the relevant EdusGPT reference, then adapt the technique to the selected project's design, stack, and interactions. [Target project workflow](APPLY_TO_PROJECT.md) · [Worked examples](EXAMPLES.md)

## 1. Copy a prompt

> Read `skills/SKILL.md` and run one-shot. Use the open project as the target. Update the theme, icons, and VFX for [route or flow] for [audience]. Choose [Default / Anime: title / AI: product / Auto]. Preserve existing behavior and constraints. Handle the remaining design decisions within scope. Inspect the repo, describe a short file-and-route plan, then implement immediately. Validate a running slice before expanding, run the build and relevant tests, and capture screenshots or clips when tools permit. Fix and retest any reproducible issue before handoff. Ask only when access, an irreversible action, or a material scope decision requires my input.

**Filled example**

> Read `skills/SKILL.md`. Run one-shot with an Anime wave motif for the current menu, home page, and lesson loader. Preserve existing functionality, core layout, both modes, and Vietnamese UI text. Redesign the menu icons, day/night pair, and relevant artwork in the same visual system. Give the toggle and loader distinct motion while preserving real progress and reduced motion. Use Auto for the palette, shapes, duration, and implementation. Inspect first, share a short plan, then execute. Verify desktop and mobile, open the menu, switch themes, toggle both ways, reload, and load a lesson. Capture a comparison and report passes and blockers.

**Icons only**

> Read `skills/SKILL.md` and run one-shot for the icons in [menu or controls]. Keep the current theme, roles, labels, and hit areas. Use Auto for the visual direction. Verify each changed control at its rendered size, test switching themes and a fallback, and fix issues in the same turn.

**VFX only**

> Read `skills/SKILL.md` and run one-shot for motion on [control and event]. Preserve state, focus, and reduced motion. Use [motif or Auto] and keep the feedback short. Verify the trigger, both directions for a switch, and cleanup on interruption. Plan, implement, and test on a real route. Capture a clip or before, middle, and after frames when a browser is available.

## 2. Specify the work before producing assets

Find the real components, render sizes, and events. For multiple themes, record a row for each theme. For a single theme with several changes, record one per affected surface or control.

| Area | Put in the plan |
|---|---|
| Theme | Stable ID, role-based tokens, colors for each mode, representative screen, and layout and locale requirements. |
| Icon | Role and state, actual size, main asset and fallback, and an art source or generation method. |
| VFX | Control, trigger, intent, movement and finish, duration, clipping surface, reduced motion, and cancellation. |
| Verification | Actual project command, route and entry action, pass condition, and evidence to collect. |

Choose a coherent motif. A wave can inform curved icon edges, a readable blue palette, and a dipping, rising, and curling streak. Preserve the meaning and state of every icon. For several themes, vary silhouettes, paths, and rhythm. Decide what must remain recognizable before generating images.

## 3. Validate a running slice and expand

1. **Connect to live source.** Locate the theme provider, icon resolver, and input handler. Use the registry and components actually called by the routes.
2. **Assess icons in place.** Select a navigation icon, a main action, and a status icon or day/night pair as scope permits. Check the actual size on relevant backgrounds. Refine the silhouette, padding, contrast, and visual weight before exporting the full set.
3. **Exercise a real effect.** Check the trigger, direction, clipping, state, and cleanup. Try both directions for a switch. For a loader, observe 0%, a midpoint, and completion.
4. **Expand within scope.** Apply the validated direction to remaining screens. For a gallery, capture the correct menu and page per theme. Use stable labels and filenames for comparison.
5. **Measure, fix, retest.** Use the target's real data and actions. Keep evidence from the corrected build. Record a blocker if a browser, asset, or permission is missing. [Icon requirements](ICONS.MD) · [VFX requirements](VFX.MD)

If an atlas renders poorly, refine the brief or generate the failed tile separately, then export and inspect it again. When generation is unavailable, use a suitable permitted asset if it meets the brief and explain the choice. Count an icon as complete once it is integrated and verified in place.

## 4. Acceptance checks and evidence

Apply the rows relevant to the brief. Use the product's support targets. As a starting point, inspect a roughly 1280 × 800 desktop viewport and 390 × 844 mobile viewport. Test narrower widths if content overflows.

| Check | Pass condition | Minimum evidence |
|---|---|---|
| Route and theme | The real route opens. Shell and content use the selected appearance. Applying, canceling, or reloading gives the intended state. | Exercise the actual route and picker or control. Record theme ID, mode, and viewport. |
| Icons | Each changed slot resolves to its correct role. Images load and decode. Icons are readable in context and maintain labels and hit areas. | Match registry entries to served files. Inspect each icon group and induce one fallback. |
| VFX | Frames move at the right time and in the right direction. State, focus, and reduced motion are correct on repeated input and route changes. | Capture frames at 0/25/50/75/100% or a real clip. Test reduced motion for each affected trigger type. |
| Progress | Displayed values reflect actual work. The finish cue plays once upon completion. Canceling prevents callbacks from the old task. | Test fast and slow or failed work, including cancellation if supported. |
| Reading and input | Text, controls, and focus are visible. VFX leaves the drawer or dialog operable. Key images retain their dimensions. | Inspect relevant modes and viewport sizes. Use Tab with Enter or Space as appropriate. |
| Build | Relevant build and tests report their results. The changed component runs on the intended route. | Record commands and outcomes. Identify pre-existing failures and any missing verification capability. |

Compare themes on the same route and viewport, and check both modes when changing their palettes. One valid screenshot covers only its observed theme and state. Fix issues at the source, then rerun the failing and nearby checks. Report **PASS** for an observed success, **FAIL** for an open defect, **BLOCKED** for a missing prerequisite, and **N/A** for an out-of-scope check. Identify a visual artifact as a screenshot only if captured from a running interface.

## 5. Deliver in the same turn

Summarize changed routes or components, artifacts, checks, and material Auto decisions. Report any remaining defect or blocked verification. Complete independent work when possible. Respect requests to stop at a plan or an approval checkpoint. External sharing follows the user's authorization.
