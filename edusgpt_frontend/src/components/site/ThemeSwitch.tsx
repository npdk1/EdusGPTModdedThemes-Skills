"use client";

import { useRef, useState } from "react";
import { useCopy } from "@/i18n/provider";
import type { Appearance, Theme } from "@/lib/theme";
import { useTheme } from "./ThemeProvider";

const COPY = {
  en: { darkMode: "Dark mode", light: "Light mode", dark: "Dark mode" },
  vi: { darkMode: "Chế độ tối", light: "Chế độ sáng", dark: "Chế độ tối" },
};

const SWITCH_ART = {
  classic: "classic",
  anime: "math", deku: "school", haikyu: "school", "blue-lock": "school",
  "spy-family": "school", sakamoto: "school",
  science: "science", kaiju: "lab",
  sail: "tides", night: "tides", "demon-tide": "tides",
  leaf: "ember", sand: "ember", "demon-flame": "ember",
  "jujutsu-veil": "seal", "jujutsu-spark": "seal", dandadan: "seal", solo: "seal",
  bocchi: "stage",
  frieren: "atelier", apothecary: "atelier", "witch-hat": "atelier", "shadow-realm": "atelier",
  chainsaw: "workshop", gachiakuta: "workshop",
  "ai-chatgpt": "ai-chatgpt",
  "ai-claude": "ai-claude",
  "ai-deepseek": "ai-deepseek",
  "ai-gemini": "ai-gemini",
  "ai-grok": "ai-grok",
} satisfies Record<Appearance, string>;

function ModeArt({ mode, family }: { mode: "day" | "night"; family: (typeof SWITCH_ART)[Appearance] }) {
  const fallback = `/illustrated-icons/${mode === "day" ? "sun" : "moon"}.webp`;
  const src = `/illustrated-icons/mode-switch/${family}-${mode}.webp`;

  return (
    <img
      src={src}
      alt=""
      width={24}
      height={24}
      draggable={false}
      className={`theme-switch-${mode}`}
      onError={({ currentTarget }) => {
        if (currentTarget.getAttribute("src") !== fallback) currentTarget.src = fallback;
      }}
    />
  );
}

export function ThemeSwitch() {
  const t = useCopy(COPY);
  const { theme, setTheme, appearance } = useTheme();
  const [activation, setActivation] = useState<{ id: number; target: Theme } | null>(null);
  const activationId = useRef(0);
  const dark = theme === "dark";
  const family = SWITCH_ART[appearance];

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={t.darkMode}
      title={dark ? t.dark : t.light}
      className="theme-switch"
      data-switch-art={family}
      onClick={() => {
        const current = document.documentElement.dataset.theme ?? theme;
        const target = current === "dark" ? "light" : "dark";
        setTheme(target);
        const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        setActivation(reducedMotion ? null : { id: ++activationId.current, target });
      }}
    >
      <span className="theme-switch-track" aria-hidden="true">
        <span className="theme-switch-scene" />
        {activation && <span className="theme-switch-wipe" key={activation.id} data-target={activation.target} />}
        <span className="theme-switch-slider">
          <span className="theme-switch-orb">
            <ModeArt mode="day" family={family} />
            <ModeArt mode="night" family={family} />
          </span>
        </span>
      </span>
      {activation && (
        <span
          className="theme-switch-impact"
          key={activation.id}
          data-target={activation.target}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            setActivation((current) => current?.id === activation.id ? null : current);
          }}
        >
          <i /><i /><i />
        </span>
      )}
    </button>
  );
}
