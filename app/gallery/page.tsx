import type { Metadata } from "next";
import { Gallery } from "@/components/home/Gallery";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { Accent } from "@/components/ui/Accent";

export const metadata: Metadata = { title: "Gallery", description: "Photos from Fiduciary Capital's investor awareness programmes, seminars and meetings.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return (
    <>
      <PageIntro accent="Gallery" text="Investor awareness programmes, seminars and meetings with fund houses." />
      <section className="wrap band"><h2 className="sr-only">Photos</h2><Gallery /></section>
      <Closing title={<>Want a session <Accent plain>for your group?</Accent></>} text="We run awareness programmes for housing societies, workplaces and families. Tell us about yours." href="/contact" cta="Request a call" />
    </>
  );
}
