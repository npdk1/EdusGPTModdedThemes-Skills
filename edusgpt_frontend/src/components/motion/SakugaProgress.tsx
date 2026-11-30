"use client";

import Script from "next/script";
import type { CSSProperties, HTMLAttributes } from "react";
import { useTheme } from "@/components/site/ThemeProvider";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-progress": HTMLAttributes<HTMLElement> & {
        value: number;
        label: string;
        active?: string;
        sequence?: string;
      };
    }
  }
}

export function SakugaProgress({ percent, label, active = true, finishMs }: {
  percent: number;
  label: string;
  active?: boolean;
  finishMs?: number;
}) {
  const { appearance } = useTheme();
  const value = Number.isFinite(percent) ? Math.max(0, Math.min(100, Math.round(percent))) : 0;
  const style = finishMs === undefined ? undefined : { "--sk-progress-finish": `${finishMs}ms` } as CSSProperties;

  return (
    <>
      <Script src="/sakuga-vfx/progress.js" />
      <sakuga-progress
        data-appearance={appearance}
        value={value / 100}
        label={label}
        active={active ? "" : undefined}
        sequence={finishMs === undefined ? undefined : ""}
        style={style}
      >
        {/* Visible until the Sakuga element attaches its shadow root. */}
        <div className="sakuga-progress-fallback">
          <span>{label}</span>
          <span aria-hidden="true">{value}%</span>
          <progress aria-label={label} max={100} value={value} />
        </div>
      </sakuga-progress>
    </>
  );
}
