"use client";

import { motion } from "motion/react";
import { Award, BadgeCheck, Mic, Rocket, Star, Users } from "lucide-react";
import { achievements } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const icons = { award: Award, users: Users, badge: BadgeCheck, mic: Mic, rocket: Rocket, star: Star };

export function Achievements({ heading = true }: { heading?: boolean }) {
  return (
    <section className="container-x py-24 md:py-32">
      {heading && (
        <SectionHeading eyebrow="Achievements" title="Milestones that" accent="build trust" text="Every registration, every programme and every investor is a promise we keep." />
      )}
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const I = icons[a.icon];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
            >
              <SpotlightCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-500 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-peacock-400 group-hover:text-white dark:bg-white/5 dark:text-peacock-300">
                    <I className="size-6" />
                  </span>
                  <span className="font-display text-3xl font-semibold text-brand-500/25 transition-colors duration-500 group-hover:text-brand-500 dark:text-peacock-300/25 dark:group-hover:text-peacock-300">
                    {a.year}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{a.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{a.text}</p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
