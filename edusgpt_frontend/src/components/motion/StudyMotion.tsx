"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { isAppearance } from "@/lib/theme";
import { playThemeEffect } from "./theme-effects";

const ACTIONS = "a.btn-primary, button.btn-primary, .home-brand-action-primary, [data-study-action]";

export function StudyMotion() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function click(event: MouseEvent) {
      const target = event.target;
      if (reduce.matches || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(target instanceof Element)) return;
      const action = target.closest<HTMLElement>(ACTIONS);
      if (!action || action.matches(":disabled,[disabled],[aria-disabled=true]") || !layer) return;
      if (action.dataset.studyAction === "locale" && action.getAttribute("aria-pressed") === "true") return;
      const bounds = action.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      // A pointer hit uses its actual position. Keyboard activation starts at the center.
      const x = event.detail ? Math.max(bounds.left, Math.min(event.clientX, bounds.right)) : bounds.left + bounds.width / 2;
      const y = event.detail ? Math.max(bounds.top, Math.min(event.clientY, bounds.bottom)) : bounds.top + bounds.height / 2;
      const selected = document.documentElement.dataset.appearance;
      if (playThemeEffect(isAppearance(selected) ? selected : "classic", action, x, y)) return;
      const surface = action.closest<HTMLDialogElement>("dialog[open]");
      const origin = surface?.getBoundingClientRect();
      const fallbackLayer = surface ?? layer;
      const ring = document.createElement("span");
      ring.className = "study-impact";
      ring.style.left = `${x - (origin?.left ?? 0)}px`;
      ring.style.top = `${y - (origin?.top ?? 0)}px`;
      ring.addEventListener("animationend", () => ring.remove(), { once: true });
      const previous = fallbackLayer.querySelectorAll(":scope > .study-impact");
      if (previous.length >= 4) previous[0]?.remove();
      fallbackLayer.append(ring);
    }

    function clear() {
      document.querySelectorAll(".study-impact").forEach((effect) => effect.remove());
    }

    // Capture keeps the effect available when a control stops propagation to its card.
    document.addEventListener("click", click, true);
    reduce.addEventListener("change", clear);
    return () => {
      document.removeEventListener("click", click, true);
      reduce.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return (
    <>
      <Script src="/sakuga-vfx/core.js" />
      <div ref={layerRef} className="study-motion-layer" aria-hidden="true" />
    </>
  );
}
