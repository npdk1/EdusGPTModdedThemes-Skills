"use client";

import { useCopy } from "@/i18n/provider";
import { publishedModel } from "@/lib/published-model";

const COPY = {
  en: {
    message: "This site is not connected to the EdusGPT backend. Creating lessons and managing AI keys require the Node.js app.",
  },
  vi: {
    message: "Trang này chưa kết nối backend EdusGPT. Tạo bài giảng và quản lý khóa AI cần bản chạy Node.js.",
  },
};

export function BackendUnavailable() {
  const t = useCopy(COPY);
  if (!publishedModel) return null;
  return <p className="panel p-4 text-sm leading-relaxed text-mist-200" role="status">{t.message}</p>;
}
