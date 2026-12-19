import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Image Gallery",
  description: "Investor awareness programmes, seminars and meetings from Fiduciary Capital.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Image gallery"
        title="Moments from"
        accent="our journey"
        text="Investor awareness programmes, seminars and meetings with fund houses."
        crumbs={[{ label: "About", href: "/about" }, { label: "Image gallery" }]}
      />
      <section className="py-10 pb-16">
        <Gallery />
      </section>
      <CtaBand />
    </>
  );
}
