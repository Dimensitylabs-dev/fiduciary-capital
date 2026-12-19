import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CtaBand } from "@/components/CtaBand";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Plain-language articles on SIPs, retirement, child education planning and smarter investing.",
  alternates: { canonical: "/insights" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Smarter money," accent="simply explained." text="Short reads on investing, planning and protecting what matters." crumbs={[{ label: "Insights" }]} />
      <section className="container-x pb-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <Link href={`/insights/${p.slug}`} className="block h-full">
                <SpotlightCard className="flex h-full flex-col">
                  <div className="relative h-44 overflow-hidden rounded-t-3xl bg-gradient-to-br from-brand-500 via-brand-600 to-peacock-500">
                    <svg viewBox="0 0 300 120" className="absolute inset-x-0 bottom-0 w-full opacity-40 transition-transform duration-700 group-hover:scale-110" aria-hidden>
                      <path d={["M0 110 C 60 100, 100 70, 150 60 S 240 20, 300 10", "M0 100 C 80 100, 120 40, 160 60 S 250 90, 300 30", "M0 60 C 80 60, 140 100, 200 100 S 270 90, 300 95"][i % 3]} stroke="white" strokeWidth="3" fill="none" />
                    </svg>
                    <span className="absolute top-4 left-4 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-muted flex items-center gap-2 text-xs">
                      {fmt(p.date)} · <Clock className="size-3" /> {p.readTime}
                    </p>
                    <h2 className="mt-3 text-lg leading-snug font-semibold">{p.title}</h2>
                    <p className="text-muted mt-3 flex-1 text-sm leading-relaxed">{p.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-500 dark:text-peacock-300">
                      Read article <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
