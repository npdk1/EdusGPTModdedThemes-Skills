"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "@/components/site/ThemeProvider";
import { MascotImage, mascotDirectory } from "./MascotImage";

export type MascotState = "idle" | "walk" | "working" | "sleep" | "celebrate" | "error";

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(notify: () => void) {
  const query = window.matchMedia(REDUCE_MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const reducedMotion = () => window.matchMedia(REDUCE_MOTION).matches;
const serverMotion = () => true;

export function MascotArtwork({
  state,
  className,
}: {
  state: MascotState;
  className?: string;
}) {
  const { appearance } = useTheme();
  const reduce = useSyncExternalStore(subscribeMotion, reducedMotion, serverMotion);
  const directory = mascotDirectory(appearance);
  const fallbackPoster = `/mascot/${state}.webp`;

  return (
    <span className={`mascot-image ${className ?? ""}`} aria-hidden="true" data-mascot-state={state} data-mascot-appearance={appearance}>
      <MascotImage
        poster={appearance === "classic" ? fallbackPoster : `${directory}/poster.webp`}
        fallbackPoster={fallbackPoster}
        animation={reduce ? undefined : `${directory}/${state}.gif`}
        width={208}
        height={208}
      />
    </span>
  );
}
