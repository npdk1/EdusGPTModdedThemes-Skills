import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewRoute } from "./ReviewRoute";

export const metadata: Metadata = {
  title: "Quiz Practice · Luyện trắc nghiệm · EdusGPT",
  description:
    "Interactive examination & quiz practice for lessons with live scoring and explanations · Luyện thi và làm bài trắc nghiệm tương tác đầy đủ câu hỏi, có bảng điều hướng và chấm điểm chi tiết.",
};

export default function Page() {
  return <Suspense fallback={null}><ReviewRoute /></Suspense>;
}
