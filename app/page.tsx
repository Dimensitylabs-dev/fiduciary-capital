import { Hero } from "@/components/home/Hero";
import { AboutIntro, Faq, PhotoBand, Process, ProductTicker, ServicesGrid, WhyUs } from "@/components/home/Sections";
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
      <PhotoBand />
      <WhyUs />
      <Process />

      <section id="calculators" className="container-x py-24 md:py-32">
        <SectionHeading align="left" eyebrow="Plan your dreams" title="Put a number" accent="on the goal." text="Move the sliders and see the SIP a family goal needs, from a first investment to a home, education or retirement." />
        <div className="mt-12">
          <Calculators initial="car" compact />
        </div>
        <div className="mt-10">
          <Button href="/calculators" variant="ghost">Open all calculators</Button>
        </div>
      </section>

      <Achievements />

      <section className="pt-8 pb-4">
        <div className="container-x">
          <SectionHeading align="left" eyebrow="Image gallery" title="From the room," accent="not a stock photo." text="Investor awareness programmes, seminars and meetings with fund houses." />
        </div>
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
