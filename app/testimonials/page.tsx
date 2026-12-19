import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TestimonialGrid, Testimonials } from "@/components/Testimonials";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What investors say about planning their goals with Fiduciary Capital.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="In our investors'" accent="own words" text="Families, professionals and retirees share what it is like to plan with us." crumbs={[{ label: "About", href: "/about" }, { label: "Testimonials" }]} />
      <Testimonials heading={false} />
      <section className="container-x pb-10">
        <TestimonialGrid />
      </section>
      <CtaBand title="Ready to write your own success story?" />
    </>
  );
}
