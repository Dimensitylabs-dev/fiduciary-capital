"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { testimonials, testimonialsAreSamples } from "@/lib/content";

export const SampleLabel = () => (testimonialsAreSamples ? <span className="rounded-md border border-muted px-2 py-px text-sm font-normal text-muted">Sample</span> : null);

const shown = testimonials.filter((t) => t.featured);

export function Testimonials() {
  const [i, set] = useState(0);
  const go = (d: number) => set((i + d + shown.length) % shown.length);
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Testimonials">
      <svg aria-hidden width="64" height="48" viewBox="0 0 64 48" className="reveal mb-5 fill-leaf opacity-60"><path d="M0 48V28C0 11 9 2 25 0v10C17 12 13 17 13 24h12v24zM36 48V28C36 11 45 2 61 0v10c-8 2-12 7-12 14h12v24z" /></svg>
      <div className="reveal-2 grid" aria-live="polite">
        {shown.map((t, n) => (
          <figure key={t.quote} aria-hidden={n !== i} className={`col-start-1 row-start-1 min-w-0 transition-[opacity,transform,filter] duration-700 ease-out-soft ${n === i ? "" : "pointer-events-none translate-y-7 opacity-0 blur-[10px]"}`}>
            <blockquote className="max-w-[940px] text-[clamp(1.75rem,3.5vw,3.125rem)] leading-[1.14] font-medium tracking-[-0.035em] text-balance">{t.quote}</blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-semibold">{t.name}</span><span className="text-muted">{t.detail}</span><SampleLabel /></figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-9 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="icon-btn round-btn"><ArrowLeft aria-hidden className="size-5" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="icon-btn round-btn"><ArrowRight aria-hidden className="size-5" /></button>
        <p className="ml-2 text-muted">{i + 1} of {shown.length}</p>
      </div>
    </div>
  );
}
