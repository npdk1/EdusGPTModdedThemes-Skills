"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeArtwork } from "@/components/icons/ThemeArtwork";
import { useCopy } from "@/i18n/provider";

const COPY = {
  en: {
    force: "Force and motion",
    minimalTitle: "Force changes motion",
    minimalBody: "Push harder and the cart speeds up faster.",
    storyTitle: "One little push",
    storyBody: "The cart starts moving when a hand pushes it.",
    classTitle: "Newton’s second law",
    filmTitle: "What if the net force is zero?",
    filmBody: "The velocity stays the same.",
  },
  vi: {
    force: "Lực và chuyển động",
    minimalTitle: "Lực làm đổi chuyển động",
    minimalBody: "Đẩy mạnh hơn, xe tăng tốc nhanh hơn.",
    storyTitle: "Một cú đẩy nhẹ",
    storyBody: "Chiếc xe bắt đầu lăn khi bàn tay đẩy nó.",
    classTitle: "Định luật II Newton",
    filmTitle: "Nếu hợp lực bằng không?",
    filmBody: "Vận tốc của vật giữ nguyên.",
  },
};

const CLASS_STEPS = ["F = m × a", "6 N = 2 kg × a", "a = 3 m/s²"];

type PreviewPalette = {
  bg: string;
  bgSunk: string;
  ink: string;
  inkSoft: string;
  rule: string;
  accent: string;
};

function SampleTitle({ title, selected }: { title: string; selected: boolean }) {
  const titleRef = useRef<HTMLSpanElement>(null);
  const [typed, setTyped] = useState<string | null>(null);

  useEffect(() => {
    const element = titleRef.current;
    if (!element || !selected) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const characters = Array.from(title.normalize("NFC"));
    const typeMs = 38;
    const eraseMs = 18;
    const typeTime = characters.length * typeMs;
    const holdUntil = typeTime + 1550;
    const eraseUntil = holdUntil + characters.length * eraseMs;
    let interval: number | undefined;
    let played = false;

    function stop() {
      window.clearInterval(interval);
      setTyped(null);
    }

    function play() {
      if (played || reduce.matches) return;
      played = true;
      const started = performance.now();
      setTyped("");
      interval = window.setInterval(() => {
        const elapsed = performance.now() - started;
        if (elapsed >= eraseUntil + typeTime) {
          stop();
          return;
        }
        let count = characters.length;
        if (elapsed < typeTime) {
          count = Math.floor(elapsed / typeMs);
        } else if (elapsed >= eraseUntil) {
          count = Math.floor((elapsed - eraseUntil) / typeMs);
        } else if (elapsed >= holdUntil) {
          count -= Math.floor((elapsed - holdUntil) / eraseMs);
        }
        setTyped(characters.slice(0, count).join(""));
      }, 32);
    }

    // On phones the picker is below the fold. Play once when the chosen sample can be seen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5) play();
      else if (played) stop();
    }, { threshold: 0.5 });
    observer.observe(element);
    reduce.addEventListener("change", stop);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
      reduce.removeEventListener("change", stop);
    };
  }, [selected, title]);

  return (
    <span ref={titleRef} className="grid font-bold leading-tight [overflow-wrap:anywhere]" data-sample-title>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">{title}</span>
      <span className="col-start-1 row-start-1" aria-hidden="true" data-typing={typed !== null}>
        {typed ?? title}
        {typed !== null ? <span className="sample-slide-caret" /> : null}
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}

export function StyleLayoutPreview({
  styleId,
  palette,
  selected,
}: {
  styleId: string;
  palette: PreviewPalette;
  selected: boolean;
}) {
  const t = useCopy(COPY);
  const visual = styleId === "visual-story";
  const classroom = styleId === "classroom";
  const cinematic = styleId === "cinematic";
  const title = visual ? t.storyTitle : classroom ? t.classTitle : cinematic ? t.filmTitle : t.minimalTitle;
  const text = visual ? t.storyBody : cinematic ? t.filmBody : t.minimalBody;

  return (
    <span
      className="sample-slide"
      data-slide-style={styleId}
      style={{ background: palette.bg, color: palette.ink, borderColor: palette.rule }}
    >
      {visual ? (
        <ThemeArtwork
          src="/samples/push-cart.webp"
          alt=""
          loading="lazy"
          className="sample-slide-photo"
        />
      ) : null}
      <span className="sample-slide-content">
        <span className="sample-slide-kicker" style={{ color: palette.accent }}>{t.force}</span>
        <SampleTitle key={title + selected} title={title} selected={selected} />
        {classroom ? (
          <span className="sample-slide-steps">
            {CLASS_STEPS.map((step, index) => (
              <span key={step} style={{ background: palette.bgSunk }}>
                <span style={{ color: palette.accent }} aria-hidden="true">0{index + 1}</span>
                {step}
              </span>
            ))}
          </span>
        ) : (
          <span className="sample-slide-body" style={{ color: palette.inkSoft }}>{text}</span>
        )}
      </span>
    </span>
  );
}
