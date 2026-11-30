"use client";

import type { ImgHTMLAttributes } from "react";
import { useTheme } from "@/components/site/ThemeProvider";
import { artworkForTheme, sampleArtworkSize } from "@/lib/appearance-artwork";
import type { Appearance } from "@/lib/theme";

export function ThemeArtwork({ src, appearanceOverride, onError, ...props }: ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  appearanceOverride?: Appearance;
}) {
  const { appearance } = useTheme();
  const selected = appearanceOverride ?? appearance;
  const artwork = artworkForTheme(src, selected);
  const size = sampleArtworkSize(src, selected);

  return (
    <img
      {...props}
      {...size}
      src={artwork}
      data-artwork-appearance={selected}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.getAttribute("src") !== src) image.src = src;
        else onError?.(event);
      }}
    />
  );
}
