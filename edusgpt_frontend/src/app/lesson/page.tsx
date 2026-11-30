import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewRoute } from "./ReviewRoute";

export const metadata: Metadata = {
  title: "Lesson player · Trình phát bài giảng",
  description:
    "Scrub forward and back, loop an A→B passage and step frame by frame on a lesson timeline, with narration and subtitles that follow every word. " +
    "Tua tới, tua lui, lặp A→B và bước từng khung hình trên timeline của bài giảng, có giọng đọc và phụ đề chạy theo từng chữ.",
};

export default function Page() {
  return <Suspense fallback={null}><ReviewRoute /></Suspense>;
}
