---
name: ai-studio-theme-design
description: Build five AI-inspired themes with one interface system and distinct palettes and motifs.
---

# AI theme design

Use [Planning](PLANS.md) to choose the workflow and [One-shot execution](ONE_SHOT.md) to verify the result. If the brief is complete or Auto covers its choices, share the plan and implement in the same turn.

## 1. Identify a motif for each theme

Use the product's layout and controls, then distinguish each set with color, material, and a motif. EdusGPT groups these five themes under AI Studio. Appearance is a visual preference. Model configuration belongs in provider settings.

| Theme | Main palette | Motif |
|---|---|---|
| ChatGPT | Porcelain white, charcoal, pale jade | Interwoven Blossom-inspired loops |
| Claude Code | Terracotta and cream paper | Clawd-inspired pixel crab |
| DeepSeek | Cobalt, ocean blue, and ice white | Blue whale and sonar ripples |
| Gemini | Blue, red, yellow, and green | Gradient four-point sparkle |
| Grok | Black, graphite, and silver | Orbital ring with a diagonal cut |

## 2. Build two palettes

Choose page, surface, ink, muted, action, on-action, and glint. Keep the roles consistent across all five and vary temperature and material cues. Check regular text at 4.5:1 on each relevant surface. Associate glint color with its interaction state.

Claude can use cream paper and a terracotta CTA in light mode, then warm brown surfaces and light peach actions in dark mode. DeepSeek uses corresponding steps in ocean blue.

## 3. Define the integration contract

```yaml
id: ai-chatgpt
family: ai
motif: soft interwoven loops
approval: preview both modes before applying
assetSet: ai-chatgpt
motion: { flight: skill-flight-ai-chatgpt, impact: skill-impact-ai-chatgpt }
```

Register each ID in the AI family with a consistent configuration and build path. Use the same route matrix to compare focus, icons, typography, and covers.

## 4. Balance artwork and content

- Create learning-themed variants from recognizable shapes. Verify sources and usage terms before using brand assets directly.
- Keep functional labels from the host UI.
- Test each theme on the landing page, loader, player, and library.
- Use CSS variables to synchronize palette and motion on desktop and mobile.

## 5. Acceptance and handoff

Compare the picker, previews, and dialogs in both modes. Check each ID's motif and palette and preserve the host application's behavior. [One-shot checks](ONE_SHOT.md)

- All five themes have both palettes, localized labels, icon sets, covers, and individual motion.
- The gallery groups them and supports preview and persistence.
- Light and dark meet contrast, focus, and hit-area requirements.
- Missing assets and reduced motion preserve interaction.
- Document inspiration, asset mappings, and how to rebuild.

[AI icons](ICONS_AI.MD) · [AI VFX](VFX_AI.MD) · [EdusGPT architecture](EDUSGPT.MD)

Shape references used for EdusGPT. [OpenAI Blossom](https://openai.com/brand/) · [Claude Code Clawd](https://github.com/anthropics/claude-code/issues/8536) · [DeepSeek](https://deepseek.com/en/) · [Gemini spark](https://blog.google/company-news/inside-google/company-announcements/gradient-g-logo-design/) · [Grok](https://x.ai/legal/brand-guidelines)
