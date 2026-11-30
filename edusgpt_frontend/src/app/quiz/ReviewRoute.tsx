"use client";
import { useSearchParams } from "next/navigation";
import { QuizClient } from "./QuizClient";
export function ReviewRoute() {
  const params = useSearchParams();
  return <QuizClient courseId={params.get("c")} />;
}
