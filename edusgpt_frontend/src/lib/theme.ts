/**
 * Dark mode, the small part.
 *
 * The whole app names colours by role ("bg-ink-900", "text-mist-300"), and
 * every ramp in globals.css is written so that turning it around repaints all
 * of it. The root attributes are enough for shared components and their CSS.
 *
 * The choice is stored, but a machine that has never chosen follows the
 * operating system, which is what a person opening the app at night expects.
 */
export type Theme = "light" | "dark";

export const THEME_KEY = "edusgpt.theme.v1";

export const FEATURED_APPEARANCES = ["classic", "anime", "science", "leaf", "sail"] as const;
export const EXTRA_APPEARANCES = ["sand", "night"] as const;
export const ACTION_ANIME_APPEARANCES = ["demon-tide", "demon-flame", "jujutsu-veil", "jujutsu-spark"] as const;
export const MUSIC_APPEARANCES = ["bocchi"] as const;
export const SPOTLIGHT_APPEARANCES = ["deku", "haikyu", "frieren", "solo", "blue-lock", "spy-family", "dandadan", "apothecary", "witch-hat", "sakamoto", "shadow-realm"] as const;
export const INK_ANIME_APPEARANCES = ["chainsaw", "gachiakuta", "kaiju"] as const;
export const AI_APPEARANCES = ["ai-chatgpt", "ai-claude", "ai-deepseek", "ai-gemini", "ai-grok"] as const;
export const APPEARANCES = [
  ...FEATURED_APPEARANCES,
  ...EXTRA_APPEARANCES,
  ...ACTION_ANIME_APPEARANCES,
  ...MUSIC_APPEARANCES,
  ...INK_ANIME_APPEARANCES,
  ...SPOTLIGHT_APPEARANCES,
  ...AI_APPEARANCES,
] as const;
export type Appearance = (typeof APPEARANCES)[number];

const APPEARANCE_KEY = "edusgpt.appearance.v1";

export function isAppearance(value: unknown): value is Appearance {
  return APPEARANCES.some((appearance) => appearance === value);
}

export function randomAnimeAppearance(current: Appearance): Appearance {
  const choices = ACTION_ANIME_APPEARANCES.filter((appearance) => appearance !== current);
  return choices[Math.floor(Math.random() * choices.length)];
}

export function readAppearance(): Appearance {
  try {
    const value = localStorage.getItem(APPEARANCE_KEY);
    return isAppearance(value) ? value : "classic";
  } catch {
    return "classic";
  }
}

export function applyAppearance(appearance: Appearance): void {
  document.documentElement.dataset.appearance = appearance;
  try {
    localStorage.setItem(APPEARANCE_KEY, appearance);
  } catch {
    // The current page can still use the preference when storage is unavailable.
  }
}

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/** Put the theme on the document. Called before first paint by the inline script. */
export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
}

/** The stored choice, or the system one the first time. */
export function readStoredTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return isTheme(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* a blocked storage must not stop the page from repainting */
  }
}

/** No stored choice yet: follow the operating system. */
export function systemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * The same decision, as a string the layout can run inline before hydration.
 *
 * Written out rather than imported: it has to run in the document's first
 * milliseconds, before any module has loaded, or the page paints light and
 * then flips.
 */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){var h=document.documentElement;var t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var a="classic";try{var s=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(s==="light"||s==="dark")t=s;var p=localStorage.getItem(${JSON.stringify(APPEARANCE_KEY)});if(${JSON.stringify(APPEARANCES)}.includes(p))a=p;}catch(e){}h.dataset.theme=t;h.dataset.appearance=a;})();`;
