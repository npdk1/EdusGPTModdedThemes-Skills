"use client";
import { useSearchParams } from "next/navigation";
import ClassroomClient from "./ClassroomClient";
export function ReviewRoute() {
  const params = useSearchParams();
  return <ClassroomClient sessionId={params.get("id")} initialVoice={params.get("voice")} />;
}
