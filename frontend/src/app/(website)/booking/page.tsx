export const metadata = { title: "Plan your stay" };
import { Suspense } from "react";
import Planner from "@/components/Planner";
export default function Page() {
  return (
    <Suspense fallback={<div className="preparing">Preparing your stay…</div>}>
      <Planner step={0} />
    </Suspense>
  );
}
