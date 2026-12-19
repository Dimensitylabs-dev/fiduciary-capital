"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="hero-dark relative overflow-hidden text-white">
      <div className="container-x relative pt-14 pb-16 md:pt-20 md:pb-20">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-center gap-1.5 text-sm text-white/50"
        >
          <Link href="/" className="hover:text-brand-300">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-brand-300">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </motion.nav>
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease }} className="eyebrow mt-8 !text-brand-300">
          {eyebrow}
        </motion.span>
        <h1 className="display mt-4 max-w-5xl text-4xl leading-[0.98] md:text-6xl">
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
              {title}
            </motion.span>
          </span>
          {accent && (
            <>
              {" "}
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span className="inline-block text-brand-300" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.22, ease }}>
                  {accent}
                </motion.span>
              </span>
            </>
          )}
        </h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }} className="mt-8">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
