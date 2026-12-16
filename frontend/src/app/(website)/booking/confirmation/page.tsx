export const metadata = { title: "Stay plan" };
import { Suspense } from "react";
import Planner from "@/components/Planner";
export default function Page() {
  return (
    <Suspense fallback={<div className="preparing">Preparing your stay…</div>}>
      <Planner step={4} />
    </Suspense>
  );
}
