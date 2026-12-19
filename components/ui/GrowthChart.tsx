"use client";

import { motion } from "motion/react";
import { useId, useMemo, useState, type KeyboardEvent, type PointerEvent } from "react";
import { inr } from "@/lib/finance";
import { yearsText, type Point } from "@/lib/goals";

const SAMPLES = 32;

const at = (data: Point[], year: number, key: "value" | "invested") => {
  const i = Math.min(data.length - 2, Math.floor(year));
  const t = year - i;
  return data[i][key] * (1 - t) + data[i + 1][key] * t;
};

/**
 * Value against amount invested, year by year. Curves are resampled to a fixed
 * number of points so one plan can morph smoothly into the next.
 */
export function GrowthChart({ data, className = "h-64", summary }: { data: Point[]; className?: string; summary: string }) {
  const gradient = useId();
  const years = data.length - 1;
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(data[years].value, data[years].invested, 1);
  const y = (n: number) => 100 - (n / max) * 92;

  const { value, invested, area } = useMemo(() => {
    const path = (key: "value" | "invested") =>
      Array.from({ length: SAMPLES + 1 }, (_, i) => {
        const x = (i / SAMPLES) * 100;
        return `${i ? "L" : "M"}${x.toFixed(2)} ${y(at(data, (i / SAMPLES) * years, key)).toFixed(2)}`;
      }).join(" ");
    const v = path("value");
    return { value: v, invested: path("invested"), area: `${v} L100 100 L0 100 Z` };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, years, max]);

  const shown = active === null ? null : Math.min(active, years);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setActive(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * years));
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setActive((a) => Math.min(years, Math.max(0, (a ?? years) + (e.key === "ArrowRight" ? 1 : -1))));
  };
  const morph = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };
  const point = data[shown ?? years];

  return (
    <figure className="relative w-full min-w-0">
      <figcaption className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[0.95rem] text-muted">
        <span className="flex items-center gap-2">
          <svg width="18" height="4" aria-hidden><line x1="0" x2="18" y1="2" y2="2" stroke="var(--chart-value)" strokeWidth="3" /></svg>
          Value <span className="figure text-ink">{inr(point.value)}</span>
        </span>
        <span className="flex items-center gap-2">
          <svg width="18" height="4" aria-hidden><line x1="0" x2="18" y1="2" y2="2" stroke="var(--chart-invested)" strokeWidth="2.5" strokeDasharray="5 3" /></svg>
          You invest <span className="figure text-ink">{inr(point.invested)}</span>
        </span>
        {shown !== null && <span className="font-medium text-brand">{shown === 0 ? "Today" : `After ${yearsText(shown)}`}</span>}
      </figcaption>
      <div
        role="img"
        aria-label={`${summary} Use the left and right arrow keys to read each year.`}
        tabIndex={0}
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
        onKeyDown={key}
        className={`relative mt-4 cursor-crosshair touch-pan-y border-b border-muted ${className}`}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="draw absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f9d62" stopOpacity="0.34" /><stop offset="1" stopColor="#1f9d62" stopOpacity="0" /></linearGradient></defs>
          {[30, 55, 80].map((l) => <line key={l} x1="0" x2="100" y1={l} y2={l} stroke="var(--line)" vectorEffect="non-scaling-stroke" />)}
          <motion.path initial={false} animate={{ d: area }} transition={morph} fill={`url(#${gradient})`} />
          <motion.path initial={false} animate={{ d: invested }} transition={morph} fill="none" stroke="var(--chart-invested)" strokeWidth={2} strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />
          <motion.path initial={false} animate={{ d: value }} transition={morph} fill="none" stroke="var(--chart-value)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {shown === null && <span aria-hidden className="pulse absolute! -right-1 size-2.5! -translate-y-1/2 ring-3 ring-raised" style={{ top: `${y(data[years].value)}%` }} />}
        {shown !== null && (
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${(shown / years) * 100}%` }}>
            <span className="absolute inset-y-0 w-px bg-muted/60" />
            <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-raised" style={{ top: `${y(data[shown].value)}%`, background: "var(--chart-value)" }} />
            <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-raised" style={{ top: `${y(data[shown].invested)}%`, background: "var(--chart-invested)" }} />
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between text-[0.95rem] text-muted" aria-hidden>
        <span>Today</span>
        <span>{yearsText(years)}</span>
      </div>
      <div className="sr-only"><table>
        <caption>{summary}</caption>
        <thead><tr><th>Year</th><th>You invest</th><th>Value</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.year}><td>{d.year}</td><td>{inr(d.invested)}</td><td>{inr(d.value)}</td></tr>)}</tbody>
      </table></div>
    </figure>
  );
}
