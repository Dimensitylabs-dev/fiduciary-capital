"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, BadgeCheck, CheckCircle2, HeartHandshake, Plus, Scale, Zap } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SpotlightCard } from "../ui/SpotlightCard";
import { Counter } from "../ui/Counter";
import { Button } from "../ui/Button";
import { Icon } from "../Icon";
import { faqs, process, products, services, strengths } from "@/lib/content";
import { site, yearsOfExperience } from "@/lib/site";

/* ---------- Product ticker ---------- */
export function ProductTicker() {
  const items = [...products.map((p) => p.title), "SIP", "SWP", "STP", "Tax Saving ELSS", "Retirement Planning", "Child Education"];
  return (
    <section aria-label="Products we offer" className="relative border-y border-line bg-[var(--surface)] py-5">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10" style={{ ["--marquee-duration" as string]: "40s" }}>
          {[...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-lg font-semibold whitespace-nowrap text-[var(--ink)]/70 md:text-xl">
              {t}
              <span className="size-2 rotate-45 rounded-[2px] bg-gradient-to-br from-brand-500 to-peacock-400" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About intro ---------- */
export function AboutIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  return (
    <section className="container-x py-24 md:py-32">
      <div ref={ref} className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(11,47,76,0.6)]">
              <Image src="/images/founder.jpg" alt={`${site.founder}, founder of Fiduciary Capital`} fill sizes="(min-width:1024px) 450px, 90vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-semibold tracking-widest text-peacock-300 uppercase">Founder</p>
                <p className="mt-1 text-xl font-semibold">{site.founder}</p>
                <p className="text-sm text-white/75">BE (Mumbai University) · PG Finance (Symbiosis)</p>
              </div>
            </div>
          </Reveal>
          <motion.div style={{ y }} className="glass absolute -right-2 top-10 rounded-3xl p-5 shadow-2xl md:right-4 lg:-right-6">
            <p className="text-4xl font-bold text-brand-500 dark:text-peacock-300">
              <Counter to={yearsOfExperience} suffix="+" />
            </p>
            <p className="text-muted mt-1 text-xs font-medium">Years of experience</p>
          </motion.div>
          <motion.div style={{ y: y2 }} className="glass absolute -left-2 bottom-16 rounded-3xl p-5 shadow-2xl lg:-left-8">
            <p className="text-4xl font-bold text-brand-500 dark:text-peacock-300">
              <Counter to={500} suffix="+" />
            </p>
            <p className="text-muted mt-1 text-xs font-medium">Happy investors</p>
          </motion.div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Welcome to Fiduciary Capital"
            title="Professional advice,"
            accent="personal care."
            text={`We have been in the mutual fund industry since ${site.founded}, bringing top-tier investment solutions to families, professionals and businesses. Our founder spent five years in banking, in Axis Bank's treasury and handling corporate forex at IndusInd Bank, before building a practice around one principle: your interests first.`}
          />
          <Reveal delay={0.2}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Goal-based, unbiased fund selection",
                "Transparent, regulated products only",
                "Regular portfolio reviews",
                "Digital convenience, human support",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.95rem] font-medium">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-peacock-500" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Button href="/about">Know about us</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
export function ServicesGrid() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-brand-50/70 to-transparent dark:via-brand-900/20" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our offerings"
          title="Everything your money needs,"
          accent="under one roof."
          text="From your first SIP to sophisticated PMS strategies, we guide every step with clarity and care."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link href={`/services/${s.slug}`} className="block h-full">
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-peacock-400 text-white shadow-lg shadow-brand-500/25 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                      <Icon name={s.icon} className="size-6" />
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold">{s.title}</h3>
                  <p className="text-muted mt-3 text-[0.95rem] leading-relaxed">{s.short}</p>
                  <span className="mt-6 block h-px w-full bg-gradient-to-r from-brand-500/0 via-brand-500/50 to-brand-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <div className="flex flex-wrap justify-center gap-2.5">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:hover:text-peacock-300"
              >
                <Icon name={p.icon} className="size-4 text-brand-500 dark:text-peacock-300" />
                {p.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Why us ---------- */
export function WhyUs() {
  const features = [
    { icon: Scale, title: "Competitive returns", text: "Diversified portfolios with sensible costs, chosen for your goals, not for commissions." },
    { icon: Zap, title: "Easy investment process", text: "Paperless onboarding and one-tap SIPs, with a real person on call." },
    { icon: HeartHandshake, title: "Fiduciary mindset", text: "Our name is our promise: we act in your best interest, always." },
    { icon: BadgeCheck, title: "Fully regulated", text: `AMFI-registered (${site.registrations.arn}) and APMI-registered for PMS.` },
  ];
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our strength"
            title="Why invest"
            accent="with us"
            text="Our mutual fund solutions are designed to offer diversified portfolios, low costs and expert management to help you reach your financial goals."
          />
          <div className="mt-10 space-y-7">
            {strengths.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="flex justify-between text-sm font-semibold">
                  <span>{s.label}</span>
                  <span className="text-brand-500 dark:text-peacock-300">
                    <Counter to={s.value} suffix="%" />
                  </span>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--surface-2)]">
                  <motion.div
                    className="relative h-full rounded-full bg-gradient-to-r from-brand-500 to-peacock-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="absolute inset-0 animate-pulse bg-white/20" />
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1} className={i % 2 === 1 ? "sm:translate-y-10" : ""}>
              <SpotlightCard className="h-full p-7">
                <f.icon className="size-9 text-brand-500 dark:text-peacock-300" strokeWidth={1.6} />
                <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{f.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="noise relative overflow-hidden bg-brand-950 py-24 text-white md:py-32">
      <div className="pointer-events-none absolute -top-32 left-1/4 size-[500px] rounded-full bg-brand-500/25 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-0 size-[420px] rounded-full bg-peacock-400/20 blur-[120px]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow !text-peacock-300">How it works</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-3xl font-semibold md:text-5xl">
              Our investment <span className="text-gradient italic">process</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/70 md:text-lg">Three clear steps, repeated with discipline for as long as you invest with us.</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative mt-20">
          <div className="absolute top-10 right-[16%] left-[16%] hidden h-[2px] bg-white/10 md:block">
            <motion.div style={{ scaleX }} className="h-full origin-left bg-gradient-to-r from-brand-400 to-peacock-300" />
          </div>
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.15} className="relative text-center">
                <div className="relative mx-auto grid size-20 place-items-center rounded-full border border-white/15 bg-brand-900 shadow-[0_0_0_8px_rgba(11,127,196,0.12)]">
                  <span className="text-2xl font-bold text-peacock-300">{p.step}</span>
                  <span className="absolute inset-0 animate-ping rounded-full border border-peacock-300/30 [animation-duration:3s]" />
                </div>
                <h3 className="mt-7 text-xl font-semibold">{p.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/65">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading align="left" eyebrow="Ask anything" title="Questions investors" accent="often ask" text="Can't find your answer? Call or WhatsApp us, we reply the same day." />
          <Reveal delay={0.2} className="mt-8">
            <Button href="/contact" variant="ghost">Talk to an advisor</Button>
          </Reveal>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <div className={`surface overflow-hidden rounded-2xl transition-colors ${open === i ? "border-brand-300 dark:border-peacock-400/40" : ""}`}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold md:p-6"
                >
                  {f.q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--surface-2)]">
                    <Plus className="size-4" />
                  </motion.span>
                </button>
                <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.35 }}>
                  <p className="text-muted px-5 pb-6 leading-relaxed md:px-6">{f.a}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

