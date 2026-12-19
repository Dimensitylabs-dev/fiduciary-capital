"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Counter } from "../ui/Counter";
import { Button } from "../ui/Button";
import { Icon } from "../Icon";
import Image from "next/image";
import { faqs, gallery, process, products, services, strengths } from "@/lib/content";
import { site } from "@/lib/site";

export function ProductTicker() {
  const items = [...products.map((p) => p.title), "SIP", "SWP", "STP", "Tax Saving ELSS", "Retirement Planning", "Child Education"];
  return (
    <section aria-label="Products we offer" className="relative overflow-hidden bg-brand-500 py-4 text-white">
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10" style={{ ["--marquee-duration" as string]: "36s" }}>
          {[...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-semibold tracking-[0.18em] whitespace-nowrap uppercase md:text-base">
              {t}
              <span className="size-1.5 rounded-full bg-saffron-300" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutIntro() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeading
          align="left"
          eyebrow="The practice"
          title="Your interests"
          accent="come first."
        />
        <div>
          <Reveal>
            <p className="display text-3xl leading-tight md:text-4xl">
              A Vasai practice built after five years in banking, around one promise: fiduciary means acting for you.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed">
              Fiduciary Capital has been in the mutual fund industry since {site.founded}. The work covers SIPs, insurance, tax planning and portfolio reviews, with a real person on call when markets or family plans change.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <Button href="/about">Meet the practice</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="relative py-10 md:py-16">
      <div className="container-x relative">
        <SectionHeading
          align="left"
          eyebrow="What we do"
          title="Advice first."
          accent="Products after."
          text="From a first SIP to PMS and SIF, every conversation starts with the goal."
        />
        <div className="mt-14">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.04}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid items-center gap-4 border-t border-line py-7 transition-colors hover:bg-brand-500 hover:px-5 hover:text-white md:grid-cols-[80px_1fr_1.2fr_auto]"
              >
                <span className="display text-2xl text-brand-500 group-hover:text-white/70">0{i + 1}</span>
                <h3 className="display text-2xl md:text-3xl">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed group-hover:text-white/80 md:text-base">{s.short}</p>
                <ArrowUpRight className="size-5 justify-self-end opacity-40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
        <Reveal className="mt-12">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]/80 transition-colors hover:text-brand-500">
                <Icon name={p.icon} className="size-4 text-brand-500" />
                {p.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PhotoBand() {
  return (
    <section className="relative h-[52vh] min-h-[320px] overflow-hidden md:h-[68vh]">
      <Image src={gallery[0].src} alt={gallery[0].alt} fill sizes="100vw" className="object-cover object-[center_35%] animate-ken" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05090d]/88 via-[#05090d]/50 to-[#05090d]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05090d]/80 via-transparent to-[#05090d]/25" />
      <div className="container-x relative flex h-full items-end pb-10 text-white md:pb-14">
        <div>
          <p className="eyebrow !text-brand-300">In the room</p>
          <h2 className="display mt-4 max-w-3xl text-4xl leading-[0.95] md:text-6xl">Advice that happens face to face, in Vasai.</h2>
          <p className="mt-4 max-w-xl text-white/70">Investor awareness programmes, seminars and fund-house meetings. Real rooms, real families, no stock photography.</p>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const features = [
    { title: "Competitive returns", text: "Diversified portfolios with sensible costs, chosen for your goals." },
    { title: "Easy investment process", text: "Paperless onboarding and SIPs, with a real person on call." },
    { title: "Fiduciary mindset", text: "Our name is our promise: we act in your best interest." },
    { title: "Fully regulated", text: `AMFI-registered (${site.registrations.arn}) and APMI-registered for PMS.` },
  ];
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading align="left" eyebrow="Why families stay" title="Clear process." accent="Close advice." />
          <div className="mt-12 space-y-8">
            {strengths.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="flex items-end justify-between gap-4">
                  <span className="text-sm font-semibold">{s.label}</span>
                  <span className="display text-3xl text-brand-500">
                    <Counter to={s.value} suffix="%" />
                  </span>
                </div>
                <div className="mt-3 h-px overflow-hidden bg-[var(--surface-2)]">
                  <motion.div
                    className="h-full bg-brand-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="border-t border-line py-7">
                <p className="text-xs font-bold tracking-[0.2em] text-brand-500">0{i + 1}</p>
                <h3 className="display mt-3 text-2xl md:text-3xl">{f.title}</h3>
                <p className="text-muted mt-3 max-w-lg leading-relaxed">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="relative overflow-hidden bg-[#06141d] py-24 text-white md:py-32">
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow !text-saffron-300">How it works</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display mt-5 text-4xl leading-[0.95] md:text-6xl">
              Three steps.
              <span className="mt-2 block text-brand-300">Then we stay.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-white/65">Collect the facts, build the portfolio, review it for as long as you invest with us.</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-8">
          <div className="absolute top-2 bottom-2 left-0 w-px bg-white/10">
            <motion.div style={{ scaleY }} className="h-full origin-top bg-brand-400" />
          </div>
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.12} className="border-b border-white/10 py-10 first:pt-0 last:border-0">
              <p className="display text-5xl text-brand-300">{p.step}</p>
              <h3 className="mt-4 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 max-w-lg text-white/65">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading align="left" eyebrow="Ask anything" title="Questions investors" accent="often ask" text="Can't find your answer? Call or WhatsApp us, we reply the same day." />
          <Reveal delay={0.2} className="mt-8">
            <Button href="/contact" variant="ghost">Talk to an advisor</Button>
          </Reveal>
        </div>
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <div className="border-t border-line">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-semibold"
                >
                  {f.q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center text-brand-500">
                    <Plus className="size-5" />
                  </motion.span>
                </button>
                <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                  <p className="text-muted pb-6 leading-relaxed">{f.a}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
