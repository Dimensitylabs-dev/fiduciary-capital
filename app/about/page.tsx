import type { Metadata } from "next";
import Image from "next/image";
import { Briefcase, GraduationCap, Landmark, LineChart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { WhyUs, Process } from "@/components/home/Sections";
import { Achievements } from "@/components/Achievements";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Founded in ${site.founded} by ${site.founder}, Fiduciary Capital provides professional, goal-based financial guidance to families in Vasai and beyond.`,
  alternates: { canonical: "/about" },
};

const journey = [
  { icon: GraduationCap, title: "Engineering & finance", text: "Bachelor of Engineering from Mumbai University and a post-graduation in Finance from Symbiosis International University." },
  { icon: Landmark, title: "Treasury at Axis Bank", text: "Handled capital account transactions such as FDI and ODI, and current account deals, inward and outward." },
  { icon: LineChart, title: "Corporate forex at IndusInd", text: "Managed forex deals for large corporates, building deep expertise in markets and risk." },
  { icon: Briefcase, title: "Fiduciary Capital", text: "Founded in 2020 to offer risk management, tax planning, investments, loans, fund raising and private equity advice." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Built on trust,"
        accent="driven by your goals."
        text={`Fiduciary Capital was founded in ${site.founded} to bring professional financial services to clients across every area of personal finance.`}
        crumbs={[{ label: "About us" }]}
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(11,47,76,0.6)]">
              <Image src="/images/founder.jpg" alt={`${site.founder}, founder`} fill sizes="450px" className="object-cover object-top" priority />
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Meet our founder" title={site.founder} />
            <Reveal delay={0.1}>
              <div className="prose-fc mt-6 text-[1.02rem]">
                <p>
                  Fiduciary Capital was founded in {site.founded} by {site.founder}, with the intention of providing professional financial services to clients in the various areas of finance.
                  She holds a Bachelor of Engineering degree from Mumbai University and a post-graduation in Finance from Symbiosis International University.
                </p>
                <p>
                  She worked in the banking industry for five years. Her first stint was with Axis Bank in the Treasury department, where she handled multiple forex deals such as capital account transactions (FDI, ODI and more) and current account transactions. She later handled forex deals for large corporates at IndusInd Bank.
                </p>
                <p>
                  Today she runs her own financial consultancy and spearheads risk management, tax planning, loans, fund raising, private equity and more, always with the client&apos;s interest at the centre.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.1}>
              <SpotlightCard className="h-full p-6">
                <span className="text-muted text-xs font-bold">0{i + 1}</span>
                <j.icon className="mt-4 size-8 text-brand-500 dark:text-peacock-300" strokeWidth={1.6} />
                <h3 className="mt-5 font-semibold">{j.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{j.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-10">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white md:p-10">
              <p className="text-xs font-bold tracking-widest text-white/70 uppercase">Our mission</p>
              <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">To help every family invest with purpose, understand their money and reach their goals with confidence.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-peacock-400 to-peacock-600 p-8 text-white md:p-10">
              <p className="text-xs font-bold tracking-widest text-white/70 uppercase">Our promise</p>
              <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">Fiduciary means acting in your best interest. That is not just our name, it is how we work every day.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyUs />
      <Process />
      <Achievements />
      <CtaBand />
    </>
  );
}
