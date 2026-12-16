export const metadata = { title: "Choose a room" };
import { Suspense } from "react";
import Planner from "@/components/Planner";
export default function Page() {
  return (
    <Suspense fallback={<div className="preparing">Preparing your stay…</div>}>
      <Planner step={1} />
    </Suspense>
  );
}
