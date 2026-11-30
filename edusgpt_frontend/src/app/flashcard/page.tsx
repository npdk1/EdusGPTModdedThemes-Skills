import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewRoute } from "./ReviewRoute";

export const metadata: Metadata = {
  title: "Flashcards · Thẻ ghi nhớ · EdusGPT",
  description:
    "Flashcard revision & preview mode for lessons · Xem trước và luyện tập thẻ ghi nhớ ôn tập nhanh bài học.",
};

export default function Page() {
  return <Suspense fallback={null}><ReviewRoute /></Suspense>;
}
