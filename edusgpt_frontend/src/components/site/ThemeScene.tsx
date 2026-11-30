"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ThemeScene() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (main) main.dataset.studyScene = pathname.split("/")[1] || "home";
  }, [pathname]);

  return null;
}
