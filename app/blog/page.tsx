import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Plain-language articles on SIPs, retirement, child education planning and smarter investing.",
  alternates: { canonical: "/blog" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Smarter money," accent="simply explained." text="Short reads on investing, planning and protecting what matters." crumbs={[{ label: "Blog" }]} />
      <section className="container-x py-10 pb-16">
        {insights.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link href={`/blog/${p.slug}`} className="group grid gap-4 border-t border-line py-10 md:grid-cols-[120px_1fr_auto] md:items-end">
              <span className="display text-4xl text-brand-500">0{i + 1}</span>
              <div>
                <p className="text-muted flex items-center gap-2 text-xs">
                  {p.category} · {fmt(p.date)} · <Clock className="size-3" /> {p.readTime}
                </p>
                <h2 className="display mt-3 text-3xl leading-tight md:text-4xl">{p.title}</h2>
                <p className="text-muted mt-3 max-w-2xl leading-relaxed">{p.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-500">
                Read article <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </section>
      <CtaBand />
    </>
  );
}
