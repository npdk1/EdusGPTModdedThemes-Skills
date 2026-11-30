import type { Metadata } from "next";
import Link from "next/link";
import { LibraryPanel } from "@/components/library/LibraryPanel";
import { SAMPLE_LESSONS } from "@/lib/lesson/sample-lesson";
import { publishedModel } from "@/lib/published-model";
import { LibraryHeader } from "./LibraryHeader";

export const metadata: Metadata = {
  title: "Lesson library",
  description:
    "Every lesson saved on this machine. Open, remove and manage the lessons already written.",
};

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {publishedModel ? (
        <>
          <LibraryHeader />
          <div className="grid gap-3 sm:grid-cols-2">
            {SAMPLE_LESSONS.map((lesson) => (
              <Link key={lesson.id} href={`/lesson?c=${encodeURIComponent(lesson.id)}`} className="panel block p-5 hover:border-brand-400">
                <p className="text-xs font-semibold text-brand-400">{lesson.subject}</p>
                <h2 className="mt-1 text-base font-bold text-mist-50">{lesson.title}</h2>
              </Link>
            ))}
          </div>
        </>
      ) : <LibraryPanel />}
    </div>
  );
}
