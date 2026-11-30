"use client";
import { useSearchParams } from "next/navigation";
import { FlashcardClient } from "./FlashcardClient";
export function ReviewRoute() {
  const params = useSearchParams();
  return <FlashcardClient courseId={params.get("c")} />;
}
