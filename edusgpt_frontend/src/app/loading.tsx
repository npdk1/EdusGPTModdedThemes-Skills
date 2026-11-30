"use client";

import { MascotArtwork } from "@/components/mascot/MascotArtwork";
import { useCopy } from "@/i18n/provider";

const COPY = {
  en: { loading: "Loading page…" },
  vi: { loading: "Đang mở trang…" },
};

export default function Loading() {
  const t = useCopy(COPY);
  return (
    <div role="status" className="flex min-h-[65vh] w-full flex-col items-center justify-center px-4 py-16">
      <MascotArtwork state="walk" className="block size-40" />
      <p className="text-sm font-semibold text-mist-100">{t.loading}</p>
    </div>
  );
}
