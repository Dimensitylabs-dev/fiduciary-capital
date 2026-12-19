import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingPage } from "@/components/OfferingPage";
import { products } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = products.find((o) => o.slug === slug);
  return item ? { title: item.title, description: item.short, keywords: item.keywords, alternates: { canonical: `/products/${slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = products.find((o) => o.slug === slug);
  if (!item) notFound();
  return <OfferingPage item={item} all={products} kind="products" />;
}
