import type { Appearance } from "./theme";

export const SAMPLE_ARTWORK = ["/samples/push-cart.webp", "/samples/pattern-cards.webp"] as const;

const FULL_HEIGHT_SAMPLE_THEMES: readonly Appearance[] = [
  "bocchi", "deku", "haikyu", "frieren", "solo",
  "blue-lock", "spy-family", "dandadan", "apothecary",
  "chainsaw", "gachiakuta", "kaiju", "witch-hat", "sakamoto", "shadow-realm",
  "ai-chatgpt", "ai-claude", "ai-deepseek", "ai-gemini", "ai-grok",
];

function isSampleArtwork(src: string) {
  return SAMPLE_ARTWORK.some((sample) => src === sample);
}

export function sampleArtworkSize(src: string, appearance: Appearance) {
  if (!isSampleArtwork(src)) return undefined;
  if (appearance === "classic") return { width: 512, height: 384 };
  if (appearance === "demon-tide" || appearance === "demon-flame") return { width: 720, height: 540 };
  if (FULL_HEIGHT_SAMPLE_THEMES.includes(appearance)) {
    return { width: 720, height: 480 };
  }
  return { width: 720, height: 240 };
}

export function artworkForTheme(src: string, appearance: Appearance) {
  if (appearance === "classic") return src;
  if (src === "/logo.png") return `/illustrated-icons/themes/${appearance}/brand.webp`;
  if (src.startsWith("/illustrated-icons/")) {
    return src.replace("/illustrated-icons/", `/illustrated-icons/themes/${appearance}/`);
  }
  if (isSampleArtwork(src)) {
    return src.replace("/samples/", `/samples/themes/${appearance}/`);
  }
  return src;
}
