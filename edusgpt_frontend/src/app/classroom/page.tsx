import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewRoute } from "./ReviewRoute";

export const metadata: Metadata = {
  title: "Classroom in session",
  description:
    "Straight into the lesson: slides appear scene by scene with their voice-over while the AI keeps writing.",
};

export default function Page() {
  return <Suspense fallback={null}><ReviewRoute /></Suspense>;
}
