"use client";

import { animate, motion, useMotionValue, useMotionValueEvent } from "motion/react";
import {
  Car, Cloud, Flag, GraduationCap, Heart, Home, Palmtree, Plane, Sprout, Sun, Target, Trophy, Gem, Building2, type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type SceneKind = "car" | "vacation" | "home" | "education" | "wedding" | "retirement" | "sip" | "custom";

type SceneDef = {
  path: string;
  token: LucideIcon;
  dest: LucideIcon;
  rotate?: boolean;
  sky: [string, string];
  skyDark: [string, string];
};

const scenes: Record<SceneKind, SceneDef> = {
  car: { path: "M20 170 C 140 170, 180 150, 300 150 S 470 165, 540 140", token: Car, dest: Flag, sky: ["#cfeaf6", "#eef7fb"], skyDark: ["#0b2433", "#07141d"] },
  vacation: { path: "M30 170 Q 300 -10 540 125", token: Plane, dest: Palmtree, rotate: true, sky: ["#c5e7f4", "#eaf6fb"], skyDark: ["#0a2230", "#07141d"] },
  home: { path: "M20 175 C 150 172, 220 150, 320 120 S 480 85, 540 85", token: Building2, dest: Home, sky: ["#d4eef8", "#f0f8fb"], skyDark: ["#0c2534", "#07141d"] },
  education: { path: "M20 175 L 120 175 L 120 145 L 230 145 L 230 115 L 340 115 L 340 85 L 450 85 L 450 70 L 540 70", token: GraduationCap, dest: Trophy, sky: ["#d7f3ea", "#eef8f6"], skyDark: ["#0b2a28", "#07141d"] },
  wedding: { path: "M20 160 C 120 60, 200 200, 300 110 S 460 40, 540 100", token: Heart, dest: Gem, sky: ["#d9e8fb", "#f1f6fd"], skyDark: ["#122033", "#07141d"] },
  retirement: { path: "M20 90 C 160 100, 260 150, 380 160 S 500 170, 540 165", token: Sun, dest: Palmtree, sky: ["#d3eef4", "#f2faf8"], skyDark: ["#0d2a2a", "#07141d"] },
  sip: { path: "M20 180 C 200 178, 330 160, 420 120 S 510 85, 540 78", token: Sprout, dest: Trophy, sky: ["#d4f3e8", "#eef9f5"], skyDark: ["#0b2a24", "#07141d"] },
  custom: { path: "M20 170 C 160 170, 200 70, 320 100 S 480 140, 540 75", token: Target, dest: Flag, sky: ["#d5eef8", "#f1f8fb"], skyDark: ["#0b2433", "#07141d"] },
};

/**
 * An animated "journey" from today to the goal. The goal token travels the path every time the plan changes,
 * with scenery that matches the dream (a road for a car, a flight path for a vacation, steps for education...).
 */
export function GoalScene({ kind, years, goalLabel, replayKey }: { kind: SceneKind; years: number; goalLabel: string; replayKey: string }) {
  const s = scenes[kind];
  const pathRef = useRef<SVGPathElement>(null);
  const t = useMotionValue(0);
  const [pos, setPos] = useState({ x: 20, y: 170, angle: 0 });
  const [debouncedKey, setDebouncedKey] = useState(replayKey);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedKey(replayKey), 350);
    return () => clearTimeout(id);
  }, [replayKey]);

  useMotionValueEvent(t, "change", (v) => {
    const p = pathRef.current;
    if (!p) return;
    const L = p.getTotalLength();
    const a = p.getPointAtLength(v * L);
    const b = p.getPointAtLength(Math.min(L, v * L + 1));
    setPos({ x: a.x, y: a.y, angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI });
  });

  useEffect(() => {
    setArrived(false);
    t.set(0);
    const c = animate(t, 1, { duration: 2.6, ease: [0.65, 0, 0.35, 1], onComplete: () => setArrived(true) });
    return () => c.stop();
  }, [debouncedKey, t]);

  const Token = s.token;
  const Dest = s.dest;
  const end = (() => {
    const nums = s.path.match(/-?\d+(\.\d+)?/g)!.map(Number);
    return { x: nums[nums.length - 2], y: nums[nums.length - 1] };
  })();
  const markers = Math.min(Math.max(years, 1), 6);

  return (
    <div className="relative overflow-hidden border border-line">
      <svg viewBox="0 0 580 220" className="block h-auto w-full" role="img" aria-label={`Animated journey towards your ${goalLabel}`}>
        <defs>
          <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={s.sky[0]}/>
            <stop offset="1" stopColor={s.sky[1]} />
          </linearGradient>
          <linearGradient id={`sky-d-${kind}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={s.skyDark[0]} />
            <stop offset="1" stopColor={s.skyDark[1]} />
          </linearGradient>
          <linearGradient id={`trail-${kind}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0096d6" />
            <stop offset="1" stopColor="#2ad89d" />
          </linearGradient>
        </defs>
        <rect width="580" height="220" fill={`url(#sky-${kind})`}/>
        <rect width="580" height="220" fill={`url(#sky-d-${kind})`} className="hidden dark:block" />

        {/* Scenery */}
        {kind === "retirement" && (
          <>
            <motion.circle cx="470" cy="70" r="34" fill="#fbbf24" fillOpacity="0.35" animate={{ cy: [66, 74, 66] }} transition={{ duration: 6, repeat: Infinity }} />
            <path d="M0 185 Q 145 170 290 185 T 580 185 V220 H0Z" fill="#2ad89d" fillOpacity="0.22" />
          </>
        )}
        {(kind === "vacation" || kind === "car" || kind === "retirement") &&
          [0, 1, 2].map((i) => (
            <motion.g key={i} initial={{ x: -120 }} animate={{ x: 700 }} transition={{ duration: 24 + i * 8, repeat: Infinity, delay: i * -9, ease: "linear" }}>
              <Cloud x={0} y={20 + i * 28} width={46 - i * 6} height={46 - i * 6} className="text-white dark:text-white/10" fill="currentColor" strokeWidth={0} />
            </motion.g>
          ))}
        {kind === "home" &&
          [60, 130, 200, 400].map((x, i) => (
            <rect key={x} x={x} y={130 - (i % 3) * 18} width="34" height={90 + (i % 3) * 18} rx="3" className="fill-brand-200/50 dark:fill-brand-800/40" />
          ))}
        {kind === "wedding" &&
          [0, 1, 2, 3, 4].map((i) => (
            <motion.g key={i} initial={{ y: 230, opacity: 0 }} animate={{ y: -30, opacity: [0, 1, 0] }} transition={{ duration: 7, repeat: Infinity, delay: i * 1.4 }}>
              <Heart x={60 + i * 100} y={0} width={14} height={14} className="text-rose-400" fill="currentColor" strokeWidth={0} />
            </motion.g>
          ))}
        {kind === "sip" &&
          [0, 1, 2, 3].map((i) => (
              <motion.circle key={i} cx={120 + i * 110} r="6" className="fill-saffron-400" initial={{ cy: -10, opacity: 0 }} animate={{ cy: 200, opacity: [0, 1, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.8 }} />
          ))}

        {/* Base road and trail */}
        {kind === "car" ? (
          <>
            <path d={s.path} fill="none" stroke="var(--color-brand-900)" strokeOpacity="0.85" strokeWidth="26" strokeLinecap="round" />
            <motion.path d={s.path} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="14 14" animate={{ strokeDashoffset: [0, -56] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
          </>
        ) : (
          <path d={s.path} fill="none" stroke="var(--line)" strokeWidth="6" strokeLinecap="round" strokeDasharray={kind === "vacation" ? "2 12" : undefined} />
        )}
        <path ref={pathRef} d={s.path} fill="none" stroke="none" />
        {kind !== "car" && (
          <motion.path
            key={debouncedKey}
            d={s.path}
            fill="none"
            stroke={`url(#trail-${kind})`}
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, ease: [0.65, 0, 0.35, 1] }}
          />
        )}

        {/* Year markers */}
        {Array.from({ length: markers - 1 }).map((_, i) => {
          const p = pathRef.current;
          if (!p) return null;
          const pt = p.getPointAtLength(((i + 1) / markers) * p.getTotalLength());
          return <circle key={i} cx={pt.x} cy={pt.y} r="4" className="fill-white stroke-brand-400" strokeWidth="2" />;
        })}

        {/* Start label */}
        <text x="20" y="208" className="fill-[var(--muted)] text-[11px] font-semibold">Today</text>

        {/* Destination */}
        <motion.g
          animate={arrived ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          transition={{ duration: 0.6 }}
          style={{ originX: `${end.x}px`, originY: `${end.y - 42}px` }}
        >
          <circle cx={end.x} cy={end.y - 42} r="22" className="fill-white dark:fill-brand-900" />
          <circle cx={end.x} cy={end.y - 42} r="22" fill="none" stroke="#2ad89d" strokeWidth="2.5" />
          {arrived && (
            <motion.circle cx={end.x} cy={end.y - 42} r="22" fill="none" stroke="#2ad89d" strokeWidth="2" initial={{ r: 22, opacity: 0.9 }} animate={{ r: 48, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity }} />
          )}
          <Dest x={end.x - 11} y={end.y - 53} width={22} height={22} className="text-saffron-600" />
        </motion.g>

        {/* Travelling token */}
        <g transform={`translate(${pos.x} ${pos.y}) rotate(${s.rotate ? pos.angle + 45 : 0})`}>
          <circle r="17" className="fill-brand-500" />
          <circle r="17" className="fill-none stroke-white/70" strokeWidth="2" />
          <Token x={-9} y={-9} width={18} height={18} className="text-white" />
        </g>
      </svg>
      <div className="absolute top-3 left-3 rounded-full bg-[var(--bg)]/80 px-3 py-1 text-[0.7rem] font-semibold backdrop-blur">
        {years} year journey to your {goalLabel}
      </div>
    </div>
  );
}
