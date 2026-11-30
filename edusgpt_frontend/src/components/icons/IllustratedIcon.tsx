import { RasterIcon } from "./RasterIcon";

export type IllustratedIconName =
  | "home" | "player" | "create" | "library" | "settings" | "streak"
  | "book" | "graduation" | "tutor" | "layers" | "speed" | "shield"
  | "quiz" | "flashcards" | "picture" | "pointer" | "trophy" | "microphone"
  | "upload" | "download" | "folder" | "search" | "sun" | "moon";

export function IllustratedIcon({
  name,
  className = "size-5",
}: {
  name: IllustratedIconName;
  className?: string;
}) {
  return <RasterIcon src={`/illustrated-icons/${name}.webp`} className={className} />;
}
