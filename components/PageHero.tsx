"use client";

import Link from "next/link";
import Image from "next/image";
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
    <section className="relative -mt-[80px] overflow-hidden pt-[80px]">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <motion.div
        className="pointer-events-none absolute -top-20 -left-20 size-[460px] rounded-full bg-brand-300/35 blur-[110px] dark:bg-brand-500/20"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute top-10 -right-24 size-[400px] rounded-full bg-peacock-200/50 blur-[110px] dark:bg-peacock-500/15"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <Image src="/images/logo-mark.png" alt="" width={420} height={420} className="animate-spin-slow pointer-events-none absolute -right-24 top-10 opacity-[0.06] dark:hidden" />
      <Image src="/images/logo-mark-dark.png" alt="" width={420} height={420} className="animate-spin-slow pointer-events-none absolute -right-24 top-10 hidden opacity-[0.06] dark:block" />

      <div className="container-x relative pt-16 pb-16 md:pt-24 md:pb-24">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-muted flex flex-wrap items-center gap-1.5 text-sm"
        >
          <Link href="/" className="hover:text-brand-500">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-brand-500">{c.label}</Link> : <span className="text-[var(--ink)]">{c.label}</span>}
            </span>
          ))}
        </motion.nav>
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05, ease }} className="eyebrow mt-8">
          {eyebrow}
        </motion.span>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.06] font-semibold tracking-tight md:text-6xl">
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
              {title}
            </motion.span>
          </span>
          {accent && (
            <>
              {" "}
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span className="text-gradient inline-block italic" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.22, ease }}>
                  {accent}
                </motion.span>
              </span>
            </>
          )}
        </h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }} className="text-muted mt-6 max-w-2xl text-lg leading-relaxed">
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
