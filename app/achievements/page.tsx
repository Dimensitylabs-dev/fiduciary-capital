import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Achievements } from "@/components/Achievements";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { yearsOfExperience } from "@/lib/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Milestones and registrations from Fiduciary Capital's work with families in Vasai and beyond.",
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
      <PageHero eyebrow="Achievements" title="Milestones that" accent="earned trust" text="Registrations, programmes and the people behind Fiduciary Capital." crumbs={[{ label: "About", href: "/about" }, { label: "Achievements" }]} />
      <section className="container-x py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="border-t border-line pt-6">
              <p className="display text-5xl text-brand-500">
                <Counter to={s.n} suffix={s.s} />
              </p>
              <p className="text-muted mt-2 text-sm">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Achievements heading={false} />
      <CtaBand />
    </>
  );
}
