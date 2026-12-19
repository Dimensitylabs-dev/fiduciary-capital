import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { insights } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Blog", description: "Plain-language articles on SIPs, education planning and retirement income.", alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return (
    <>
      <PageIntro accent="Blog" text="Short reads on the decisions investors ask us about most." />
      <section className="wrap band">
        {insights.map((p) => (
          <article key={p.slug} className="reveal hover-row border-line last:border-b">
            <Link href={`/blog/${p.slug}`} className="group grid gap-x-14 gap-y-3 py-10 md:grid-cols-[12rem_1fr]">
              <p className="text-muted"><span className="block font-medium text-leaf">{p.category}</span><time dateTime={p.date}>{formatDate(p.date)}</time><span className="block">{p.readTime}</span></p>
              <div><h2 className="title-sub max-w-[30ch] transition-colors group-hover:text-brand">{p.title}</h2><p className="lead mt-4 max-w-[60ch]">{p.excerpt}</p></div>
            </Link>
          </article>
        ))}
      </section>
      <Closing />
    </>
  );
}
