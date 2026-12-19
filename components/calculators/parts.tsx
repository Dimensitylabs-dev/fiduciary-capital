"use client";

import { animate, motion, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useId, useState } from "react";
import { inr } from "@/lib/finance";

/** A number that glides to its new value whenever inputs change. */
export function AnimatedValue({ value, format = (n: number) => inr(n) }: { value: number; format?: (n: number) => string }) {
  const mv = useMotionValue(value);
  const [display, setDisplay] = useState(format(value));
  useMotionValueEvent(mv, "change", (v) => setDisplay(format(v)));
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [value, mv]);
  return <span className="tabular-nums">{display}</span>;
}

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (n: number) => string;
  suffix?: string;
}) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <div className="flex items-center rounded-xl border border-line bg-[var(--surface-2)] px-3 py-1.5 focus-within:border-brand-400">
          <input
            type="number"
            aria-label={label}
            value={Number.isInteger(value) ? value : Number(value.toFixed(1))}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
            }}
            className="w-24 bg-transparent text-right text-sm font-bold text-brand-600 outline-none [appearance:textfield] dark:text-peacock-300 [&::-webkit-inner-spin-button]:appearance-none"
          />
          {suffix && <span className="text-muted ml-1 text-xs">{suffix}</span>}
        </div>
      </div>
      <input
        id={id}
        type="range"
        className="range mt-3"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--fill" as string]: `${fill}%` }}
      />
      {format && (
        <div className="text-muted mt-1.5 flex justify-between text-[0.7rem]">
          <span>{format(min)}</span>
          <span>{format(max)}</span>
        </div>
      )}
    </div>
  );
}

/** Year-by-year growth bars: what you put in versus what it becomes. */
export function GrowthBars({ data }: { data: { year: number; invested: number; value: number }[] }) {
  const gid = useId().replace(/:/g, "");
  const max = Math.max(...data.map((d) => d.value), 1);
  const W = 100;
  const H = 60;
  const n = data.length;
  const gap = n > 25 ? 0.4 : 0.9;
  const bw = (W - gap * (n - 1)) / n;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-40 w-full" role="img" aria-label="Year by year growth of your investment">
        <defs>
          <linearGradient id={`v-${gid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2fc0b0" />
            <stop offset="1" stopColor="#0b7fc4" />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const x = i * (bw + gap);
          const hv = (d.value / max) * H;
          const hi = (d.invested / max) * H;
          return (
            <g key={i}>
              <motion.rect
                x={x}
                width={bw}
                rx={Math.min(bw / 2, 1.2)}
                fill={`url(#v-${gid})`}
                initial={{ height: 0, y: H }}
                animate={{ height: hv, y: H - hv }}
                transition={{ duration: 0.8, delay: i * (0.6 / n), ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.rect
                x={x}
                width={bw}
                rx={Math.min(bw / 2, 1.2)}
                fill="var(--color-brand-900)"
                fillOpacity="0.35"
                initial={{ height: 0, y: H }}
                animate={{ height: hi, y: H - hi }}
                transition={{ duration: 0.8, delay: i * (0.6 / n), ease: [0.22, 1, 0.36, 1] }}
              />
            </g>
          );
        })}
      </svg>
      <div className="text-muted mt-2 flex items-center justify-between text-[0.7rem]">
        <span>Year 1</span>
        <span className="flex gap-4">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-brand-900/40 dark:bg-brand-300/40" /> Invested</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-gradient-to-b from-peacock-400 to-brand-500" /> Value</span>
        </span>
        <span>Year {data.length}</span>
      </div>
    </div>
  );
}

/** Donut comparing invested amount and wealth gained. */
export function Donut({ invested, gains }: { invested: number; gains: number }) {
  const total = Math.max(invested + gains, 1);
  const r = 42;
  const c = 2 * Math.PI * r;
  const g = gains / total;
  return (
    <div className="relative mx-auto size-44">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="11" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--color-brand-500)" strokeWidth="11" strokeOpacity="0.35" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#donut-g)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - g) }}
          initial={{ strokeDashoffset: c }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="donut-g">
            <stop offset="0" stopColor="#2fc0b0" />
            <stop offset="1" stopColor="#0b7fc4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-muted text-[0.65rem] font-medium uppercase tracking-wider">Wealth gained</p>
          <p className="text-xl font-bold">
            <AnimatedValue value={g * 100} format={(n) => `${n.toFixed(0)}%`} />
          </p>
        </div>
      </div>
    </div>
  );
}
