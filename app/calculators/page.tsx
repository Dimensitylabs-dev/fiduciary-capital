import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Calculators } from "@/components/calculators/Calculators";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Financial Calculators: SIP, Retirement, Child Education & Dream Goals",
  description: "Free animated calculators for SIP, retirement corpus, child education, child wedding, dream home, dream car, dream vacation and custom goals.",
  keywords: ["SIP calculator", "retirement calculator", "child education calculator", "goal planning calculator", "dream car calculator"],
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Financial calculators"
        title="Put a number"
        accent="on your dreams."
        text="Choose a goal, move the sliders and watch your plan come to life. Every result updates instantly."
        crumbs={[{ label: "Calculators" }]}
      />
      <section className="container-x pb-10">
        <Calculators />
      </section>
      <CtaBand title="Turn this number into a real plan." text="We will pick the right funds, set up your SIPs and review progress with you every year." />
    </>
  );
}
