import { Hero } from "@/components/home/Hero";
import { AboutIntro, Faq, Process, ProductTicker, ServicesGrid, WhyUs } from "@/components/home/Sections";
import { Achievements } from "@/components/Achievements";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { Calculators } from "@/components/calculators/Calculators";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductTicker />
      <AboutIntro />
      <ServicesGrid />
      <WhyUs />
      <Process />

      <section id="calculators" className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Plan your dreams" title="Goal calculators that" accent="come alive" text="Move the sliders and watch your plan take shape, from your first SIP to the car, home or retirement you are dreaming of." />
        <div className="mt-12">
          <Calculators initial="car" compact />
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/calculators" variant="ghost">Open all calculators</Button>
        </div>
      </section>

      <Achievements />

      <section className="container-x pb-8">
        <SectionHeading eyebrow="Gallery" title="Moments from" accent="our journey" text="Investor awareness programmes, seminars and meetings with India's leading fund houses." />
        <div className="mt-12">
          <Gallery />
        </div>
      </section>

      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
