import type { Metadata } from "next";
import DocPage, { docFor } from "@/components/DocPage";
import { SERVICES } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = docFor("services", slug);
  return { title: f?.entry.title, description: f?.entry.short };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DocPage kind="services" slug={slug} />;
}
