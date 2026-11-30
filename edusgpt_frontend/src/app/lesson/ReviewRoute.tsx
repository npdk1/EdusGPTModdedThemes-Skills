"use client";
import { useSearchParams } from "next/navigation";
import LessonClient from "./LessonClient";
import { LessonHeader } from "./LessonHeader";
export function ReviewRoute() {
  const params = useSearchParams();
  const mode = params.get("mode");
  return <div className="lesson-shell px-4 py-3 sm:px-6 lg:flex lg:h-full lg:flex-col lg:gap-2 lg:py-2"><LessonHeader /><div className="flex min-h-0 flex-1 flex-col"><LessonClient courseId={params.get("c") || params.get("id")} initialMode={mode === "quiz" || mode === "flashcard" ? mode : null} /></div></div>;
}
