import type { Metadata } from "next";
import { Suspense } from "react";
import { GuidedPlanner } from "@/components/planner/GuidedPlanner";
import { Backdrop } from "@/components/ui/Backdrop";

export const metadata: Metadata = {
  title: "Plan a goal",
  description: "Choose a goal, enter the amount and time, and see the monthly SIP it could need. Then send your plan to Fiduciary Capital.",
  alternates: { canonical: "/plan" },
};

export default function PlanPage() {
  return (
    <section className="relative overflow-clip">
      <Backdrop />
      <div className="wrap relative !max-w-[1240px] pt-10 pb-24 md:pt-14">
        <h1 className="tag enter mb-8"><span className="pulse" />Plan a goal</h1>
        <Suspense fallback={<div className="min-h-[70vh]" />}><GuidedPlanner /></Suspense>
      </div>
    </section>
  );
}
