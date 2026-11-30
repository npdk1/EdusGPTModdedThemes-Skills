# Worked examples for EdusGPTModdedThemes-Skills

Paste a brief into your coding agent and replace the example routes with the ones in your repo. Start from the target site's content and user actions, then choose the relevant EdusGPT technique. [Adapt the reference to a project](APPLY_TO_PROJECT.md) · [One-shot acceptance criteria](ONE_SHOT.md)

## 1. Personal portfolio

> Read `skills/SKILL.md` and run one-shot in the open portfolio repo. Choose Default and use Auto for the palette details, icons, and motion. Update the home page, project grid, and mobile menu. Preserve the case studies, working GitHub and demo links, and current contact flow. Refine one project card in the live UI before applying it to the grid. Share a short plan, then implement and verify in the same turn.

- **Adaptation.** Reuse the role-based page, text, and action tokens. Derive the palette from project images or personal branding. Map the icons to code links, external links, and menu controls. Add a brief cue to the card or menu.
- **First slice.** One project card with a real title, description, and link. Check it on mobile, then update the remaining cards and menu.
- **Done when.** Links go to the correct projects, Tab order is clear, the menu opens and closes, and long titles are readable on mobile. Reduced motion preserves access to content and links.

## 2. Online store

> Read `skills/SKILL.md` and run one-shot in the existing storefront. Use Default with the store brand. Update the listing, product cards, mobile filters, and add-to-cart feedback. Preserve price, currency, variants, stock, product URLs, and checkout behavior. Use Auto for palette details and supporting artwork. Trigger the finish cue after a successful add-to-cart response and test a failure in the development environment.

- **Adaptation.** Apply drawer tokens to the filter panel and role-based artwork to search, wishlist, and cart controls. Trigger the finish cue on success. Use a pending indicator when the work has no known total.
- **First slice.** One real product card and the mobile filter panel. Navigate from the listing to the product and observe the cart badge after an action.
- **Done when.** Filtering and variant selection still work. Prices and stock are readable. Quantity follows actual cart data. Test errors, two rapid additions, and keyboard use in a fixture or existing test environment.

## 3. SaaS dashboard

> Read `skills/SKILL.md` and run one-shot for the open dashboard. Choose AI with a restrained monochrome palette and a short scan cue. Use Auto for the visual details. Update the sidebar, metric cards, table, and loading states. Keep permissions, metric calculations, and search/filter behavior. Check laptop, mobile, and reduced motion. Share the plan and implement it immediately.

- **Adaptation.** Use two role-based palettes. Map icons to navigation, sort, filter, and download. Use a glint after a successful refresh and clear pending and error feedback in the table.
- **First slice.** A route with a table and a filter. Review populated, empty, loading, and error states.
- **Done when.** Sorting, filtering, keyboard access, and table scrolling work. Statuses and values are legible. Switching and reloading restores settings if the target supports persistence.

## 4. Documentation or technical blog

> Read `skills/SKILL.md` and run one-shot in the documentation repo. Use Default from the brand palette. Update the table of contents, code blocks, and copy control. Preserve URLs, heading anchors, content, and search. Use Auto for the palette and lightweight motion. Test a long article on a narrow viewport and check copy feedback and reduced motion.

- **Adaptation.** Carry over panel contrast and focus tokens. Map icons to search, copy, and navigation. Report the actual clipboard outcome and label the button.
- **First slice.** A long article with a table, code block, and nested headings. Update the table of contents and code block there.
- **Done when.** Deep links reach their headings, copy feedback follows a successful clipboard response, code scrolls on mobile, and link and button focus is visible.

## 5. Service landing page

> Read `skills/SKILL.md` and choose Anime with a wave and cut-paper motif. Run one-shot for the existing service landing page's hero, mobile menu, three service cards, and form feedback. Keep the copy, form fields, validation, and submission endpoint. Use Auto for artwork details and subtle VFX. Verify both error and success states.

- **Adaptation.** Carry the motif through the palette, icon shapes, and motion. Use imagery relevant to the service. Play the finish cue after the contact form succeeds.
- **First slice.** Hero, one service card, and a real form action. Check hierarchy and reading at two viewports before expanding.
- **Done when.** The CTA leads to the correct form or route, field errors remain clear, the finish cue follows a successful response, and reduced motion preserves reading and submission.

Use the target repo's data, assets, and toolchain for each example. [General, icon-only, and VFX-only prompts](ONE_SHOT.md)
