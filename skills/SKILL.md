---
name: edusgpt-modded-themes-skills
description: Adapt EdusGPT theme, icon, and VFX techniques to the user's existing website. Includes a one-shot workflow, project examples, and measurable checks in the real UI.
---

# EdusGPTModdedThemes-Skills

Start with [Apply the skill to a target project](APPLY_TO_PROJECT.md). Identify the skill directory, the EdusGPT reference, and the target repository before changing files. Read the relevant reference implementation, then identify the target component, the technique to adapt, and a way to verify it. Implement in the target project. [EdusGPT reference](EDUSGPT.MD) · [Project examples](EXAMPLES.md)

Use [One-shot execution](ONE_SHOT.md) for the deliverables and acceptance criteria and [Planning](PLANS.md) to decide whether clarification is needed. If the brief is complete or Auto covers its open choices, inspect the repo, share a short plan, and execute in the same turn. Honor a request for a plan or approval before implementation.

## Execution order

1. Inspect the target routes, controls, assets, and behavior. Apply choices already stated in the brief.
2. Name the real files or components in the plan. Specify the palette, icon roles, motion cues, and the checks for each change.
3. Build a small slice on a real route. Refine it until icons are clear at their rendered size and behavior is correct. Then cover the remaining scope.
4. Run the project's relevant checks and exercise real interactions. Fix reproducible regressions and rerun the affected checks. Capture evidence when a browser is available.
5. Deliver integrated code and assets. Report meaningful assumptions, observed verification, and any checks still blocked.

| Family | Theme | Icons | VFX |
|---|---|---|---|
| Default | [Default themes](THEMES_SKILLS_DEFAULT.MD) | [Default icons](ICONS_DEFAULT.MD) | [Default VFX](VFX_DEFAULT.MD) |
| Anime | [Anime themes](THEMES_SKILLS_ANIME.MD) | [Anime icons](ICONS_ANIME.MD) | [Anime VFX](VFX_ANIME.MD) |
| AI | [AI themes](THEMES_SKILLS_AI.MD) | [AI icons](ICONS_AI.MD) | [AI VFX](VFX_AI.MD) |

The shared documents specify tokens, asset resolution, state, and motion. Each family adds its own design method. Choose the parts of the EdusGPT implementation that fit the target project. [Theme guide](THEMES_SKILL.MD) · [Icon guide](ICONS.MD) · [VFX guide](VFX.MD)
