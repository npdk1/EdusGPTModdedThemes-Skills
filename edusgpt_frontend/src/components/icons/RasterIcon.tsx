import type { ComponentType, ImgHTMLAttributes } from "react";
import { ThemeArtwork } from "./ThemeArtwork";

type IconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt">;

export type IconComponent = ComponentType<IconProps>;

export function RasterIcon({ src, className, width = 20, height = 20, ...props }: IconProps & { src: string }) {
  return (
    <ThemeArtwork
      src={src}
      alt=""
      width={width}
      height={height}
      draggable={false}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
      className={`inline-block shrink-0 object-contain ${className ?? ""}`}
    />
  );
}

export function rasterIcon(src: string): IconComponent {
  return function Icon(props: IconProps) {
    return <RasterIcon src={src} {...props} />;
  };
}
