"use client";

import { MascotArtwork, type MascotState } from "./MascotArtwork";
import { SakugaProgress } from "@/components/motion/SakugaProgress";
import { useCopy } from "@/i18n/provider";

const COPY = {
  en: { progress: "Progress" },
  vi: { progress: "Tiến trình" },
};

export function MascotStatus({
  label,
  progress,
  height = 220,
  state,
}: {
  label: string;
  progress?: number;
  height?: number;
  state?: MascotState;
}) {
  const t = useCopy(COPY);
  const percent = progress === undefined ? undefined : Math.max(0, Math.min(100, Math.round(progress)));
  const mood = state ?? (percent === undefined ? "idle" : percent === 100 ? "celebrate" : "working");

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-brand-700/50 bg-ink-950/70">
      <div
        className="grid place-items-center bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-action)_12%,transparent),transparent_66%)]"
        style={{ height }}
      >
        <MascotArtwork state={mood} className="block h-full max-h-52 w-full max-w-52" />
      </div>
      <div className="space-y-2 px-4 pb-4">
        <p className="text-center text-sm font-medium text-mist-100">{label}</p>
        {percent !== undefined ? (
          <SakugaProgress label={t.progress} percent={percent} active={percent < 100} />
        ) : null}
      </div>
    </div>
  );
}
