"use client";

import { motion } from "motion/react";
import { achievements } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";

export function Achievements({ heading = true }: { heading?: boolean }) {
  return (
    <section className={`container-x ${heading ? "py-24 md:py-32" : "pt-8 pb-24 md:pb-32"}`}>
      {heading && (
        <SectionHeading align="left" eyebrow="Achievements" title="Milestones that" accent="build trust" text="Every registration, every programme and every investor is a promise we keep." />
      )}
      <div className={`${heading ? "mt-14" : ""}`}>
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-3 border-t border-line py-8 md:grid-cols-[140px_1fr_1.3fr] md:items-baseline"
          >
            <span className="display text-3xl text-brand-500">{a.year}</span>
            <h3 className="text-xl font-semibold">{a.title}</h3>
            <p className="text-muted leading-relaxed">{a.text}</p>
          </motion.div>
        ))}
        <div className="border-t border-line" />
      </div>
    </section>
  );
}
