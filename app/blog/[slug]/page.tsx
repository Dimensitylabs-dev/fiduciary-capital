import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { insights } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return insights.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = insights.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", publishedTime: p.date } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = insights.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow={`${p.category} · ${p.readTime}`} title={p.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.category }]} />
      <article className="container-x max-w-3xl py-12 pb-10">
        {p.body.map((para, i) => (
          <Reveal key={i} delay={Math.min(i * 0.05, 0.2)}>
            <p className={`mb-6 text-lg leading-[1.85] ${i === 0 ? "text-[var(--ink)] first-letter:float-left first-letter:mr-3 first-letter:display first-letter:text-6xl first-letter:leading-none first-letter:text-brand-500" : "text-muted"}`}>{para}</p>
          </Reveal>
        ))}
        <Link href="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 hover:gap-3">
          <ArrowLeft className="size-4" /> All articles
        </Link>
      </article>
      <CtaBand />
    </>
  );
}
