# EdusGPT reference frontend

[Repository overview](../README.md) · [Tiếng Việt](../README_VN.md) · [Architecture reference](../skills/EDUSGPT.MD)

This sample accompanies EdusGPTModdedThemes-Skills. The original EdusGPT interface before the theme mods was developed by @npdk1. [Original, unmodded EdusGPT source](https://github.com/npdk1/EdusGPT) Use it to see what the theme, icon, and VFX techniques look like in a running app. The application guide maps those techniques to a different target project. [Apply the skill to your project](../skills/APPLY_TO_PROJECT.md)

Use Node.js 22.19 or later.

```bash
npm ci
npm run dev
```

```bash
npm run assets
npm run verify
npm run build -- --webpack
```

All locked public assets are included. The asset command validates them and restores missing files. An optional `EDUSGPT_ASSET_BASE` can point to a matching HTTPS or loopback HTTP mirror. Serve `out/` over HTTP after building the static export.

The frontend includes the theme gallery, sample lessons, quizzes, and flashcards. The original application's backend powers AI lesson generation, server-side narration, and server-side library operations.
