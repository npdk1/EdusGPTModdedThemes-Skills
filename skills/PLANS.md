# Plan a frontend redesign and choose a direction

Start with the existing brief and target repository. Locate the relevant reference implementation before proposing changes. Record the real entry point and a way to verify the result. [Target project mapping](APPLY_TO_PROJECT.md) · [One-shot acceptance criteria](ONE_SHOT.md)

## Step 1. Inspect the project and identify the decisions

- Find the run, build, and test commands, main routes, stylesheet entry, theme owner, icon resolver, and VFX triggers.
- Choose a representative screen with an actual shell or page, an interactive control, and its existing states. Record appearance, rendered dimensions, and accessible names.
- Separate firm requirements, routine decisions the repo informs, and choices that need the user. An instruction to add a Claude Code theme already selects the AI family, visual reference, and operation. Exact shades, padding, particle size, and CSS implementation can follow existing conventions.

## Step 2. Choose the workflow

| Situation | Action |
|---|---|
| The brief is sufficient | Share the plan and implement it in the same turn. Use the established UI for small, reversible decisions. |
| The user chooses Auto | Select an option within the brief, state the reasoning, and execute in the same turn. Preserve a family the user has already selected. |
| Two interpretations materially change scope or deliverables | Ask about the highest-impact decision. Continue independent inspection while waiting. |
| Required access, source material, or approval is missing, or an action is hard to reverse | Name the prerequisite and ask only about the affected action. |
| The user requests a plan only or approval first | Provide an executable plan and stop at the requested point. |

## Step 3. Ask only when a decision is open

If a family is still unclear and selecting it would materially change the result, ask one question with three concrete choices and **4. Auto**. Once the family is known, ask only about the remaining decision within that family. A clear free-text answer counts as a choice.

> Which design family should guide the project?
>
> 1. **Default** — use the project's brand or subject matter as the visual source.
> 2. **Anime** — build an appearance and motion language around a selected work or animated world.
> 3. **AI** — draw shapes, colors, and motifs from an AI provider's visual identity.
> 4. **Auto** — pick the best fit for the project and its users.

With **Auto on the first question**, state which family you selected and why. With **Auto after selecting a family**, keep that family and handle the remaining creative details within scope. Finish the brief's creative questions once Auto covers them. Handle access and irreversible actions according to their actual requirements.

| Decision | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Default concept | Brand colors and materials | Audience or subject matter | Neutral with one accent | Auto |
| Anime concept | Color and linework from the selected work | Gesture from the named character | A distinctive setting or prop | Auto |
| AI concept | Minimal geometry and glyphs | Mascot and illustrated icons | A shared identity across two distinct color modes | Auto |
| Scope | One representative route | Shell and named routes | Shared components throughout the related user flow | Auto |

Adapt these examples to the brief, repository, and feasibility. Use any named series, provider, motion intensity, export format, and theme count as stated. If the prompt says “update the menu icons and VFX,” start with the existing menu and follow the current design system when it is clear. Record reversible details such as color, padding, and naming as assumptions when helpful.

## Step 4. Share the plan before editing

Write four to six short steps using the files, components, and screens found in the target. Give each step a change, a deliverable, and a check. Map borrowed EdusGPT techniques to the actual destination components.

1. **Running slice.** Pick a route and representative icon roles. Define the theme ID, tokens, display sizes, and interaction.
2. **Assets.** Identify source or generation brief, formats, and fallbacks. Review icons at rendered size before expanding the set.
3. **Integration.** Connect palette, icons, and VFX to the components invoked by real routes, with triggers, motion limits, and cleanup.
4. **Verification.** Name the build command, browser path, states, and expected output. Compare screenshots or a clip against the agreed direction.
5. **Repair and handoff.** Fix observed issues, rerun related checks, and report PASS, FAIL, BLOCKED, or N/A from the evidence.

If implementation is already authorized, share the plan and start. When one tool is unavailable, use another appropriate check and report what still could not be observed. [Prompt, quality gates, and handoff](ONE_SHOT.md)
