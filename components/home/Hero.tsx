"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "../ui/Button";
import { gallery } from "@/lib/content";
import { site, yearsOfExperience } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section ref={ref} className="hero-dark relative overflow-hidden text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-28 right-[-10%] size-[460px] rounded-full bg-brand-400/25 blur-3xl"
        animate={{ scale: [1, 1.14, 1], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <p aria-hidden className="display pointer-events-none absolute -left-6 top-24 select-none text-[22vw] leading-none text-white/[0.035]">
        FC
      </p>

      <motion.div style={{ y: yText, opacity }} className="container-x relative grid min-h-[calc(100svh-13.5rem)] items-end gap-10 pb-8 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:pb-10 lg:pt-12">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow !text-brand-300">
            Vasai · Since {site.founded}
          </motion.p>
          <h1 className="display mt-7 max-w-4xl text-[3.15rem] leading-[0.88] sm:text-7xl lg:text-[6.2rem]">
            {["Invest to", "achieve your", "financial goals."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.1 + i * 0.1, ease }}
                >
                  {i === 2 ? <span className="text-brand-300">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Goal-based mutual funds, SIPs and insurance for families in Vasai and beyond. Clear advice, regulated products, and a practice that puts your interests first.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }} className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Request a call</Button>
            <Button href="/calculators" variant="ghostOnDark" arrow={false}>Plan a goal</Button>
          </motion.div>
        </div>

        <motion.div style={{ y: yPhoto }} className="relative hidden h-[58vh] lg:block">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="absolute inset-0 overflow-hidden"
          >
            <Image src={gallery[0].src} alt={gallery[0].alt} fill preload sizes="42vw" className="object-cover animate-ken" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05090d]/75 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 text-sm font-semibold">{gallery[0].caption}</p>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="container-x relative lg:hidden">
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {gallery.slice(0, 4).map((g) => (
            <div key={g.src} className="relative h-40 w-64 shrink-0 overflow-hidden">
              <Image src={g.src} alt={g.alt} fill sizes="256px" className="object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-xs font-semibold">{g.caption}</p>
            </div>
          ))}
        </div>
      </div>

      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="container-x relative grid grid-cols-3 gap-4 border-t border-white/10 py-6 md:gap-6"
      >
        {[
          [`${yearsOfExperience}+`, "Years of practice"],
          ["500+", "Investors served"],
          [site.registrations.arn, "AMFI registered"],
        ].map(([n, l]) => (
          <div key={l} className="min-w-0">
            <dt className="text-xs text-white/55">{l}</dt>
            <dd className="display mt-1 whitespace-nowrap text-[0.95rem] leading-tight tracking-tight sm:text-2xl md:text-4xl">{n}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
