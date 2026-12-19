"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { GraduationCap, Home, ShieldCheck, TrendingUp, Palmtree } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Button } from "../ui/Button";
import { site, yearsOfExperience } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const rotating = ["retirement", "child's education", "dream home", "wealth creation"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative -mt-[80px] overflow-hidden pt-[80px]">
      {/* Background layers */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <motion.div
        className="pointer-events-none absolute -left-40 top-10 size-[560px] rounded-full bg-brand-300/35 blur-[120px] dark:bg-brand-500/25"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-32 top-40 size-[520px] rounded-full bg-peacock-200/50 blur-[120px] dark:bg-peacock-500/20"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative grid min-h-[calc(100svh-80px)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-10">
        <motion.div style={{ y: yText, opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="glass inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-xs font-semibold"
          >
            <span className="rounded-full bg-gradient-to-r from-brand-500 to-peacock-400 px-2.5 py-1 text-white">AMFI registered</span>
            <span className="text-muted">{site.registrations.arn} · Since {site.founded}</span>
          </motion.div>

          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl lg:text-[4.4rem]">
            {["Invest", "with", "purpose."].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.08, ease }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="text-gradient inline-block italic"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.45, ease }}
              >
                Grow with trust.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="text-muted mt-7 max-w-xl text-lg leading-relaxed"
          >
            Personal, goal-based guidance for your{" "}
            <RotatingWord />
            . Mutual funds, SIPs, insurance and more, planned around the life you want.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="/contact">Start your plan</Button>
            <Button href="/calculators" variant="ghost" arrow={false}>
              Try goal calculators
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-7"
          >
            {[
              [`${yearsOfExperience}+`, "Years of trust"],
              ["500+", "Investors served"],
              ["9", "Product categories"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="text-muted text-xs">{l}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual */}
        <motion.div style={{ y: yCard }} className="relative mx-auto w-full max-w-[540px] [perspective:1200px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -60 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.6, ease }}
            className="pointer-events-none absolute inset-[-12%] flex items-center justify-center"
          >
            <Image src="/images/logo-mark.png" alt="" width={600} height={600} priority className="animate-spin-slow opacity-[0.07] dark:hidden" />
            <Image src="/images/logo-mark-dark.png" alt="" width={600} height={600} priority className="animate-spin-slow hidden opacity-[0.08] dark:block" />
          </motion.div>

          <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.3, ease }}
              className="glass relative rounded-[1.75rem] p-6 shadow-[0_40px_100px_-40px_rgba(11,47,76,0.55)] md:p-7"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted text-xs font-medium">Family goal portfolio</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight">₹48,62,410</p>
                  <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-peacock-100 px-2 py-0.5 text-xs font-semibold text-peacock-700 dark:bg-peacock-500/15 dark:text-peacock-300">
                    <TrendingUp className="size-3" /> Illustrative growth
                  </p>
                </div>
                <div className="flex gap-1 rounded-full bg-[var(--surface-2)] p-1 text-[0.7rem] font-semibold">
                  {["1Y", "5Y", "10Y"].map((t, i) => (
                    <span key={t} className={`rounded-full px-2.5 py-1 ${i === 2 ? "bg-brand-500 text-white" : "text-muted"}`}>{t}</span>
                  ))}
                </div>
              </div>
              <GrowthChart />
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { icon: GraduationCap, label: "Education", pct: 72 },
                  { icon: Home, label: "Dream home", pct: 46 },
                  { icon: Palmtree, label: "Retirement", pct: 31 },
                ].map((g, i) => (
                  <div key={g.label} className="rounded-2xl bg-[var(--surface-2)] p-3">
                    <g.icon className="size-4 text-brand-500 dark:text-peacock-300" />
                    <p className="mt-2 text-[0.7rem] font-semibold">{g.label}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-peacock-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${g.pct}%` }}
                        transition={{ duration: 1.6, delay: 1.2 + i * 0.15, ease }}
                      />
                    </div>
                    <p className="text-muted mt-1 text-[0.65rem]">{g.pct}% funded</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 1.1, ease }}
              className="absolute -left-4 top-[44%] md:-left-14"
              style={{ transform: "translateZ(60px)" }}
            >
              <div className="glass animate-float flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl">
                <span className="grid size-9 place-items-center rounded-xl bg-peacock-400 text-white">₹</span>
                <div>
                  <p className="text-[0.7rem] text-muted">Monthly SIP</p>
                  <p className="text-sm font-bold">₹15,000 auto-invested</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease }}
              className="absolute -right-3 -bottom-12 md:-right-10"
              style={{ transform: "translateZ(80px)" }}
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl [animation:float_8s_ease-in-out_infinite_1s]">
                <span className="grid size-9 place-items-center rounded-xl bg-brand-500 text-white">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <p className="text-[0.7rem] text-muted">Family protected</p>
                  <p className="text-sm font-bold">Life + health cover</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-[var(--line)] pt-2">
          <motion.span animate={{ y: [0, 12, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="size-1.5 rounded-full bg-brand-500" />
        </div>
      </motion.div>
    </section>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom font-semibold text-brand-600 dark:text-peacock-300">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={rotating[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="whitespace-nowrap"
        >
          {rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function GrowthChart() {
  const line = "M0 150 C 40 145, 70 140, 100 128 S 160 118, 190 100 S 250 92, 280 70 S 340 40, 380 22";
  return (
    <svg viewBox="0 0 380 170" className="mt-6 h-44 w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="hero-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2fc0b0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#0b7fc4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b7fc4" />
          <stop offset="1" stopColor="#2fc0b0" />
        </linearGradient>
      </defs>
      {[40, 80, 120].map((y) => (
        <line key={y} x1="0" x2="380" y1={y} y2={y} stroke="var(--line)" strokeDasharray="4 6" />
      ))}
      <motion.path
        d={`${line} L380 170 L0 170Z`}
        fill="url(#hero-fill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="url(#hero-line)"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
      {/* Invested baseline */}
      <motion.path
        d="M0 150 L380 95"
        fill="none"
        stroke="var(--muted)"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeDasharray="3 5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
      />
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.7, type: "spring" }} style={{ originX: "380px", originY: "22px" }}>
        <circle cx="380" cy="22" r="12" fill="#2fc0b0" opacity="0.25">
          <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="380" cy="22" r="5.5" fill="#fff" stroke="#14a596" strokeWidth="3" />
      </motion.g>
    </svg>
  );
}
