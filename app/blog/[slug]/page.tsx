import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { insights } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: "article", publishedTime: post.date } } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, datePublished: post.date, author: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/blog/${slug}` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro title={post.title} text={`${formatDate(post.date)}, ${post.readTime}`} parent={{ label: "Articles", href: "/blog" }} />
      <article className="wrap band">
        <div className="mx-auto max-w-[66ch] space-y-6 text-lg leading-relaxed md:text-xl md:leading-relaxed">{post.body.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="mx-auto mt-16 max-w-[66ch] border-t border-line pt-8">
          <h2 className="title-md">Read next</h2>
          <ul className="mt-3 space-y-3">{insights.filter((p) => p !== post).map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="text-link">{p.title}</Link></li>)}</ul>
        </div>
      </article>
      <Closing />
    </>
  );
}
