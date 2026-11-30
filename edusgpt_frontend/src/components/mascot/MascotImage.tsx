"use client";

import { useCallback, useRef, useState } from "react";
import type { Appearance } from "@/lib/theme";

interface MascotImageProps {
  poster: string;
  fallbackPoster: string;
  animation?: string;
  width: number;
  height: number;
  onAnimationLoad?: () => void;
  onAnimationError?: () => void;
}

export function mascotDirectory(appearance: Appearance) {
  return appearance === "classic" ? "/mascot" : `/mascot/${appearance}`;
}

export function MascotImage({ poster, fallbackPoster, animation, width, height, onAnimationLoad, onAnimationError }: MascotImageProps) {
  return (
    <>
      <Poster key={poster} src={poster} fallback={fallbackPoster} width={width} height={height} />
      {animation ? (
        <Animation key={animation} src={animation} width={width} height={height} onReady={onAnimationLoad} onError={onAnimationError} />
      ) : null}
    </>
  );
}

function Poster({ src, fallback, width, height }: { src: string; fallback: string; width: number; height: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed ? fallback : src}
      onError={failed || src === fallback ? undefined : () => setFailed(true)}
      alt=""
      width={width}
      height={height}
      draggable={false}
      className="mascot-image-poster"
    />
  );
}

function Animation({ src, width, height, onReady, onError }: {
  src: string;
  width: number;
  height: number;
  onReady?: () => void;
  onError?: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const settled = useRef(false);
  const finish = useCallback(() => {
    if (settled.current) return;
    settled.current = true;
    setReady(true);
    onReady?.();
  }, [onReady]);
  const fail = useCallback(() => {
    if (settled.current) return;
    settled.current = true;
    setFailed(true);
    onError?.();
  }, [onError]);
  const attach = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    if (img.naturalWidth > 0) finish();
    else fail();
  }, [finish, fail]);

  if (failed) return null;
  return (
    <img
      ref={attach}
      src={src}
      onLoad={finish}
      onError={fail}
      alt=""
      width={width}
      height={height}
      draggable={false}
      fetchPriority="low"
      className="mascot-image-animation"
      data-ready={ready}
    />
  );
}
