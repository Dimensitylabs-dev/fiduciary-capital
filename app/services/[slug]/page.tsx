import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingPage } from "@/components/OfferingPage";
import { services as items } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return items.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((s) => s.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.short + " " + item.intro.slice(0, 120),
    keywords: item.keywords,
    alternates: { canonical: `/services/${item.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = items.find((s) => s.slug === slug);
  if (!item) notFound();
  return <OfferingPage item={item} all={items} kind="services" />;
}
