import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Achievements } from "@/components/Achievements";
import { Gallery } from "@/components/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { yearsOfExperience } from "@/lib/site";

export const metadata: Metadata = {
  title: "Achievements & Gallery",
  description: "Milestones, registrations and moments from Fiduciary Capital's investor awareness programmes and events.",
  alternates: { canonical: "/achievements" },
};

const stats = [
  { n: yearsOfExperience, s: "+", l: "Years in the industry" },
  { n: 500, s: "+", l: "Investors served" },
  { n: 9, s: "", l: "Product categories" },
  { n: 3, s: "", l: "Regulatory registrations" },
];

export default function AchievementsPage() {
  return (
    <>
      <PageHero eyebrow="Achievements" title="Milestones and" accent="memories" text="A look at the registrations, programmes and people that shape Fiduciary Capital." crumbs={[{ label: "About", href: "/about" }, { label: "Achievements & gallery" }]} />
      <section className="container-x">
        <div className="surface grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-[var(--line)] md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="bg-[var(--surface)] p-8 text-center">
              <p className="text-gradient text-5xl font-bold">
                <Counter to={s.n} suffix={s.s} />
              </p>
              <p className="text-muted mt-2 text-sm">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Achievements heading />
      <section className="container-x pb-10">
        <SectionHeading eyebrow="Gallery" title="Moments from" accent="our journey" />
        <div className="mt-12">
          <Gallery />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
