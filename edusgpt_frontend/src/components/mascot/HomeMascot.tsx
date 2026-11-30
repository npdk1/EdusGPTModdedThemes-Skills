"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, X } from "@/components/icons/UiIcons";
import { useTheme } from "@/components/site/ThemeProvider";
import { useCopy } from "@/i18n/provider";
import { MascotImage, mascotDirectory } from "./MascotImage";

const COPY = {
  en: { play: "Play demo", replay: "Replay", stop: "Stop", loading: "Loading demo…", duration: "10 sec" },
  vi: { play: "Phát mẫu", replay: "Phát lại", stop: "Dừng", loading: "Đang tải bản mẫu…", duration: "10 giây" },
};

const DURATION_MS = 10_000;

export function HomeMascot({ label }: { label: string }) {
  const { appearance } = useTheme();
  const directory = mascotDirectory(appearance);
  return <TeachingDemo key={appearance} label={label} directory={directory} />;
}

function TeachingDemo({ label, directory }: { label: string; directory: string }) {
  const t = useCopy(COPY);
  const stageRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const [take, setTake] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    setPlaying(false);
    setLoading(false);
  }, []);

  const play = useCallback(() => {
    started.current = true;
    setTake((previous) => previous + 1);
    setPlaying(true);
    setLoading(true);
  }, []);

  const startTimer = useCallback(() => {
    setLoading(false);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(stop, DURATION_MS);
  }, [stop]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5 && !started.current && !reduce.matches) play();
    }, { threshold: 0.5 });
    observer.observe(stage);
    reduce.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", stop);
      window.clearTimeout(timer.current);
    };
  }, [play, stop]);

  return (
    <figure className="overflow-hidden rounded-xl border border-brand-700/50 bg-ink-950/70">
      <div ref={stageRef} className="mascot-image aspect-[448/264]" aria-busy={loading}>
        <MascotImage
          poster={`${directory}/teaching.webp`}
          fallbackPoster="/mascot/teaching.webp"
          animation={playing ? `${directory}/teaching.gif?play=${take}` : undefined}
          width={448}
          height={264}
          onAnimationLoad={startTimer}
          onAnimationError={stop}
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-1">
        <span className="min-w-0 flex-1 text-sm font-medium text-mist-100">{label}</span>
        <button
          type="button"
          onClick={playing ? stop : play}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-ink-700 bg-ink-900 px-2.5 text-xs font-semibold text-mist-200 hover:border-brand-500 hover:text-brand-100"
        >
          {playing ? <X className="size-4" /> : <Play className="size-4" />}
          {playing ? t.stop : take > 0 ? t.replay : t.play}
        </button>
        <span className="text-xs tabular-nums text-mist-400">{loading ? t.loading : t.duration}</span>
      </figcaption>
    </figure>
  );
}
