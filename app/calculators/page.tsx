import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { Calculators } from "@/components/planner/Calculators";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "SIP, retirement and goal calculators",
  description: "Free calculators for SIP, retirement, child's education, wedding, home, car, vacation and custom goals.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <>
      <PageIntro accent="Calculators" text="Drag a slider, or click any figure and type your own." />
      <section className="wrap py-12 pb-24 md:py-16 md:pb-32">
        <Calculators />
        <p className="mt-8 text-sm text-muted lg:ml-[16.5rem]">Results are illustrations that assume constant returns and inflation. They are not a promise of future returns. {site.disclaimer}</p>
      </section>
    </>
  );
}
