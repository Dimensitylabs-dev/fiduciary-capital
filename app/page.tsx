import type { Metadata } from "next";
import Link from "next/link";
import { Achievements } from "@/components/home/Achievements";
import { CostOfWaiting } from "@/components/home/CostOfWaiting";
import { FounderPhoto } from "@/components/home/Founder";
import { Gallery } from "@/components/home/Gallery";
import { Marquee } from "@/components/home/Marquee";
import { ProcessStory } from "@/components/home/ProcessStory";
import { ProductExplorer } from "@/components/home/ProductExplorer";
import { ServicesPanel } from "@/components/home/ServicesPanel";
import { Testimonials } from "@/components/home/Testimonials";
import { Closing } from "@/components/layout/Closing";
import { HeroPlanner } from "@/components/planner/HeroPlanner";
import { Accent } from "@/components/ui/Accent";
import { Backdrop } from "@/components/ui/Backdrop";
import { Faq } from "@/components/ui/Faq";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const facts = [
  ["Mutual fund distributor", `AMFI ${site.registrations.arn}`],
  ["PMS distributor", `APMI ${site.registrations.aprn}`],
  ["Based in", "Vasai West, Maharashtra"],
  ["Working with investors", `Since ${site.founded}`],
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-clip">
        <Backdrop full />
        <div className="wrap relative pt-10 pb-10 md:pt-18">
          <HeroPlanner />
          <dl className="reveal mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-10 gap-y-5">
            {facts.map(([k, v]) => <div key={k} className="border-t border-line pt-4"><dt className="text-[0.95rem] text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <Marquee />

      <section className="wrap band">
        <p className="eyebrow reveal">Why start early</p>
        <h2 className="title-lg reveal max-w-[760px]">Prices rise while you wait. <Accent>Plan for the later number.</Accent></h2>
        <div className="reveal-2 mt-12"><CostOfWaiting /></div>
        <p className="mt-4.5 text-[0.95rem] text-muted">Illustrative costs and inflation rates.</p>
      </section>

      <section id="products" className="wrap band !pt-0">
        <p className="eyebrow reveal">Products</p>
        <h2 className="title-lg reveal mb-10 max-w-[640px]">What do you want your <Accent>money to do?</Accent></h2>
        <ProductExplorer />
      </section>

      <section id="services" className="wrap band !pt-0">
        <ServicesPanel>
          <p className="eyebrow reveal !text-[#8fd0f5]">Services</p>
          <h2 className="title-lg reveal">Help before, during and <Accent plain className="text-[#7fe0ae]">after you invest</Accent></h2>
          <p className="reveal-2 mt-6 max-w-[400px] text-xl leading-[1.55] text-white/82">Choosing a fund is one part of it. These are the others.</p>
        </ServicesPanel>
      </section>

      <section id="process" className="wrap band !pt-0">
        <p className="eyebrow reveal">How it works</p>
        <h2 className="title-lg reveal mb-12 max-w-[760px]">How we build and <Accent className="whitespace-nowrap">look after</Accent> your portfolio</h2>
        <ProcessStory />
      </section>

      <section id="about" className="wrap band flex flex-wrap items-center gap-x-22 gap-y-14 !pt-0">
        <FounderPhoto />
        <div className="min-w-0 flex-[1_1_340px]">
          <p className="eyebrow reveal">About</p>
          <h2 className="title-lg reveal max-w-[600px]">You deal with the person <Accent>who runs it</Accent></h2>
          <p className="lead reveal-2 mt-7 max-w-[620px]">Aishwarya Ravindra Mohol founded Fiduciary Capital in {site.founded}, after five years in banking with Axis Bank&apos;s treasury department and IndusInd Bank&apos;s corporate forex desk.</p>
          <p className="lead reveal-3 mt-4 max-w-[620px]">She is an engineer from Mumbai University with a postgraduate degree in finance from Symbiosis International University.</p>
          <p className="mt-7"><Link href="/about" className="text-link">Read about Fiduciary Capital</Link></p>
        </div>
      </section>

      <section id="achievements" className="wrap band !pt-0">
        <h2 className="title-lg reveal mb-11">Achievements</h2>
        <Achievements />
      </section>

      <section id="testimonials" className="relative overflow-clip bg-mint">
        <div aria-hidden className="blob -top-24 -right-24 size-96 bg-[#2ebd7b] opacity-25" />
        <div className="wrap band relative">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h2 className="eyebrow reveal">What investors say</h2><Link href="/testimonials" className="text-link mb-5">Read all testimonials</Link></div>
          <Testimonials />
        </div>
      </section>

      <section id="gallery" className="wrap band">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 className="title-lg reveal max-w-[700px]">Out of the office, <Accent>teaching investing</Accent></h2>
          <Link href="/gallery" className="text-link">Open the gallery</Link>
        </div>
        <Gallery />
      </section>

      <section id="faq" className="wrap band grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-18 gap-y-10 !pt-0">
        <div className="self-start"><p className="eyebrow reveal">Questions</p><h2 className="title-lg reveal">Questions people <Accent>ask first</Accent></h2></div>
        <div className="reveal-2"><Faq /></div>
      </section>

      <Closing />
    </>
  );
}
