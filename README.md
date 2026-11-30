<p align="center">
  <img src="docs/branding/edusgpt-mark.webp" width="92" height="92" alt="EdusGPT anime Play logo">
</p>

<h1 align="center">EdusGPTModded<wbr>Themes-Skills</h1>

<p align="center">
  <strong>A frontend theme, icon, and VFX skill kit</strong><br>
  Learn from the EdusGPT interface and use its techniques to redesign your own website.
</p>

<p align="center">
  <strong>English</strong> · <a href="README_VN.md">Tiếng&nbsp;Việt</a> · <a href="skills/SKILL.md">Skill&nbsp;guide</a> · <a href="skills/EXAMPLES.md">Examples</a> · <a href="#edusgpt-showcase">Showcase</a> · <a href="https://edusgpt-ui-review.roomycatfish6.chatgpt.site/">Live&nbsp;demo</a>
</p>

<p align="center">
  <a href="https://github.com/npdk1/EdusGPTModdedThemes-Skills"><img src="docs/branding/badges/source.png" height="20" alt="Source on GitHub"></a>
  <a href="LICENSE"><img src="docs/branding/badges/license.png" height="20" alt="MIT License"></a>
  <a href="#edusgpt-showcase"><img src="docs/branding/badges/themes.png" height="20" alt="31 EdusGPT themes"></a>
  <a href="https://nextjs.org/"><img src="docs/branding/badges/next.png" height="20" alt="Reference built with Next.js 16.3.6"></a>
</p>

---

## Start with your project

1. Open the repository you want to redesign in your coding agent. Give it access to the `skills/` directory from this kit.
2. Point it to `skills/SKILL.md` and name the routes or controls you want changed. Choose Default, Anime, AI, or **Auto** for decisions you want the agent to make.
3. The agent identifies the target repo, reads the relevant EdusGPT example, and maps the technique to a real component in your site. It states a short plan, implements it, then verifies and fixes the result in the same run when the brief is complete.

**Copy and adapt this prompt**

> Read `skills/SKILL.md` from EdusGPTModdedThemes-Skills. Use the repository I have open as the target. Run one-shot for the theme, icons, and VFX on [routes or controls]. Use [Default / Anime / AI / Auto] and keep [existing behavior or constraints]. Read the relevant EdusGPT example, map the technique to the target components, then show a short plan and implement it. Test real interactions and fix issues before handing it back.

The skill can infer routine visual choices from the target UI. The guided choices are available when a design decision would materially change the outcome. [Apply the skill to your project](skills/APPLY_TO_PROJECT.md) · [One-shot prompts and acceptance criteria](skills/ONE_SHOT.md) · [Planning and Auto](skills/PLANS.md)

## EdusGPT showcase

Each card pairs the actual category drawer on the left with that theme’s home page on the right. Both views were captured in Chromium after selecting the theme in the app. Try them on the live site under **Settings → Appearance → Browse themes**. [Open Appearance settings](https://edusgpt-ui-review.roomycatfish6.chatgpt.site/setup/#appearance) · [Open a sample lesson](https://edusgpt-ui-review.roomycatfish6.chatgpt.site/lesson/?c=sample-newton-2)

### Default

Classic is a neutral starting point. Math Study Desk and Science Lab add learning-themed illustrations and their own palettes. The first row shows light mode and the second shows dark mode.

![Theme-specific menus beside Classic, Math Study Desk, and Science Lab in both modes](docs/screenshots/default.webp)

### Anime

Twenty-three screenshots show appearances inspired by Naruto, One Piece, Demon Slayer, Jujutsu Kaisen, and other series. Each appearance uses its own artwork, mascot, palette, and motion profile.

![All 23 anime-inspired EdusGPT appearances with their corresponding category drawers](docs/screenshots/anime.webp)

### AI Studio

Five appearances draw on distinct visual references. ChatGPT uses interwoven porcelain loops. Claude Code uses an orange pixel crab inspired by Clawd. DeepSeek uses a cobalt whale, Gemini uses a multicolor four-point spark, and Grok uses a monochrome orbit crossed by a diagonal line.

![The five AI Studio home pages beside their corresponding category drawers](docs/screenshots/ai-studio.webp)

### VFX in motion

Eight clips show the Sakuga progress and finish effects. The last two show the DeepSeek and Grok light/dark switches. Each GIF uses the frontend’s own CSS animation, sampled in Chromium and enlarged for readability.

| Preview | Preview |
|---|---|
| **Naruto · Leaf eddy**<br>![Naruto · Leaf eddy](docs/screenshots/vfx/01-leaf-eddy.gif) | **Demon Slayer · Water crest**<br>![Demon Slayer · Water crest](docs/screenshots/vfx/02-water-crest.gif) |
| **Demon Slayer · Cinder burst**<br>![Demon Slayer · Cinder burst](docs/screenshots/vfx/03-cinder-burst.gif) | **Jujutsu Kaisen · Lightning steps**<br>![Jujutsu Kaisen · Lightning steps](docs/screenshots/vfx/04-lightning-steps.gif) |
| **Bocchi the Rock! · Guitar rhythm**<br>![Bocchi the Rock! · Guitar rhythm](docs/screenshots/vfx/05-guitar-rhythm.gif) | **ChatGPT · Interwoven loops**<br>![ChatGPT · Interwoven loops](docs/screenshots/vfx/06-interwoven-loops.gif) |
| **Claude Code · Pixel claws**<br>![Claude Code · Pixel claws](docs/screenshots/vfx/07-pixel-claws.gif) | **Gemini · Prism spark**<br>![Gemini · Prism spark](docs/screenshots/vfx/08-prism-spark.gif) |
| **DeepSeek · Sonar switch**<br>![DeepSeek · Sonar switch](docs/screenshots/vfx/09-sonar-switch.gif) | **Grok · Silver slice switch**<br>![Grok · Silver slice switch](docs/screenshots/vfx/10-silver-slice.gif) |

## How the EdusGPT reference transfers

| In the reference | In your project |
|---|---|
| Theme tokens for surfaces, text, buttons, and focus | Use the target site’s existing styles or design system. Derive the palette from its brand and content. |
| Icons selected by role, with a fallback | Map real controls such as external links, filters, and cart controls to the target site’s icon system. |
| Progress and switches drive short effects from real state | Trigger motion on an existing interaction or a confirmed outcome. Keep keyboard behavior and reduced motion. |

The agent records the target path, the reused technique, the actual component or route, and a check for each change. The skill also works from its written EdusGPT reference when the sample source is unavailable. [EdusGPT architecture and techniques](skills/EDUSGPT.MD)

## Example projects

| Project | What the agent can rework | What it checks |
|---|---|---|
| **Portfolio** | Home page, project cards, external-link icons, mobile menu | Real case study links, keyboard navigation, and long titles on mobile |
| **Online store** | Product cards, filter drawer, cart icons, add-to-cart feedback | Filters, variant selection, prices, and cart count match existing behavior |
| **SaaS dashboard** | Sidebar, metric cards, data tables, and loading states | Sorting, filtering, empty and error states, and reduced motion |
| **Docs or technical blog** | Table of contents, code blocks, search and copy controls | Deep links, clipboard feedback, narrow screens, and focus |
| **Service landing page** | Hero, service cards, mobile navigation, and contact-form feedback | CTA destinations, field validation, and response-driven success feedback |

Each example includes a prompt, a first UI slice to build, and an observable definition of done. [Read the five worked examples](skills/EXAMPLES.md)

## Choose a design family

| Family | Direction | Guides |
|---|---|---|
| **Default** | Build from the project’s own brand and content. | [Theme](skills/THEMES_SKILLS_DEFAULT.MD) · [Icons](skills/ICONS_DEFAULT.MD) · [VFX](skills/VFX_DEFAULT.MD) |
| **Anime** | Carry a recognizable motif through the palette, artwork, and motion. | [Theme](skills/THEMES_SKILLS_ANIME.MD) · [Icons](skills/ICONS_ANIME.MD) · [VFX](skills/VFX_ANIME.MD) |
| **AI** | Use a visual identity as inspiration for a theme with its own icon and motion language. | [Theme](skills/THEMES_SKILLS_AI.MD) · [Icons](skills/ICONS_AI.MD) · [VFX](skills/VFX_AI.MD) |

Use the shared guides to check implementation and accessibility. [Theme tokens](skills/THEMES_SKILL.MD) · [Icons and fallbacks](skills/ICONS.MD) · [Interaction and motion](skills/VFX.MD)

## Run the EdusGPT reference locally

The included `edusgpt_frontend/` is the sample used by the kit. It ships with lesson data and public assets, independent of the project you want to redesign. Use Node.js 22.19 or newer to run it.

```bash
cd edusgpt_frontend
npm ci
npm run dev
```

Open the page and choose **Settings → Appearance → Browse themes**. Use `npm run verify` for the repo’s checks and `npm run build -- --webpack` for a static export. [Local frontend](http://127.0.0.1:3000) · [Reference setup and build](edusgpt_frontend/README.md)

```text
.
├── README.md
├── README_VN.md
├── LICENSE
├── skills/               Entry point, transfer guide, examples, and design families
├── docs/                 Brand mark, screenshot galleries, and VFX recordings
└── edusgpt_frontend/     Runnable EdusGPT reference source
```

## Why I shared the kit

I built a frontend refresh for my team's EdusGPT project. The team passed on integrating it into the main project, so I shared the skills and the working example as a standalone release. Other teams can use the same process with their own content and interface.

## Credits and license

- The original EdusGPT frontend and its interface before the theme mods come from @npdk1’s EdusGPT project. The local sample in this kit builds on that interface with custom themes, artwork, and motion. [Original, unmodded EdusGPT source](https://github.com/npdk1/EdusGPT)
- Motion reference by finktheartist. [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx)
- EdusGPT source uses the MIT license. Third-party fonts and assets retain their own notices. [MIT License](LICENSE)
