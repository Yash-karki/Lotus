export const metadata = { title: "Guest details" };
import { Suspense } from "react";
import Planner from "@/components/Planner";
export default function Page() {
  return (
    <Suspense fallback={<div className="preparing">Preparing your stay…</div>}>
      <Planner step={2} />
    </Suspense>
  );
}
