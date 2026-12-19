import type { Metadata } from "next";
import { SampleLabel } from "@/components/home/Testimonials";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { testimonials, testimonialsAreSamples } from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What investors say about working with Fiduciary Capital.",
  alternates: { canonical: "/testimonials" },
  ...(testimonialsAreSamples ? { robots: { index: false } } : {}),
};

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro accent="Testimonials" text="What investors say about planning and investing with us." />
      <section className="wrap band columns-1 gap-4 md:columns-2">
        {testimonials.map((t) => (
          <figure key={t.quote} className="card reveal mb-4 break-inside-avoid p-8 md:p-9">
            <blockquote className="text-2xl leading-snug font-medium tracking-tight">{t.quote}</blockquote>
            <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-medium">{t.name}</span><span className="text-muted">{t.detail}</span><SampleLabel /></figcaption>
          </figure>
        ))}
      </section>
      <Closing />
    </>
  );
}
