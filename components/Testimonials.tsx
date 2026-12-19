"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { testimonials } from "@/lib/content";

export function Testimonials({ heading = true }: { heading?: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      className={`relative overflow-hidden bg-[#05090d] text-white ${heading ? "py-24 md:py-32" : "pb-8"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heading && (
        <div className="container-x">
          <span className="eyebrow !text-brand-300">Testimonials</span>
          <h2 className="display mt-5 max-w-3xl text-4xl leading-[0.98] sm:text-5xl md:text-[3.6rem]">
            Trusted by families <span className="text-brand-300">across Vasai</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">Sample notes for presentation. Real, consented client feedback will replace these before launch.</p>
        </div>
      )}
      <div className="container-x mt-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.name + t.quote}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <blockquote className="display max-w-5xl text-3xl leading-[1.15] md:text-5xl">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-8 text-sm">
              <span className="font-semibold">{t.name}</span>
              <span className="text-white/55"> · {t.detail}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-10 flex flex-wrap gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.name + i}
              type="button"
              aria-label={`Show testimonial from ${item.name}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-10 bg-brand-400" : "w-5 bg-white/20 hover:bg-brand-300"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialGrid() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {testimonials.map((t) => (
        <figure key={t.name + t.quote} className="border-t border-line pt-6">
          <blockquote className="display text-2xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-5 text-sm">
            <span className="font-semibold">{t.name}</span>
            <span className="text-muted"> · {t.detail}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
