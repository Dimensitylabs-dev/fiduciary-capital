"use client";

import { useState } from "react";
import { process } from "@/lib/content";

const N = 36;
const kind = (i: number) => (i % 9 < 5 ? 0 : i % 9 < 8 ? 1 : 2);
const fills = ["var(--chart-invested)", "var(--leaf)", "#6f8795"];
const names = [["Equity", 24], ["Debt", 52], ["Other", 80]] as const;

// The same 36 dots tell all three steps: scattered facts, sorted portfolio, rising path. Positions are percentages.
const seen = [0, 0, 0];
const sorted = Array.from({ length: N }, (_, i) => {
  const k = kind(i);
  const n = seen[k]++;
  return [19 + k * 28 + (n % 3) * 5, 82 - Math.floor(n / 3) * 8.5];
});
const layouts = [
  Array.from({ length: N }, (_, i) => {
    const a = i * 2.39996;
    const r = 6.6 * Math.sqrt(i + 0.6);
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r * 1.02];
  }),
  sorted,
  Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    return [8 + t * 84, 86 - Math.pow(t, 1.7) * 68 + Math.sin(t * 17) * 3.5];
  }),
];

export function ProcessStory() {
  const [step, setStep] = useState(0);
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-12 gap-y-8">
      <div className="reveal-2 relative h-80 overflow-hidden rounded-[36px] border border-line bg-[radial-gradient(circle_at_50%_40%,var(--mint-strong),var(--mint)_70%)] md:h-[440px]" role="img" aria-label="Scattered dots sort into a portfolio, then follow a rising path">
        {layouts[step].map(([x, y], i) => (
          <span key={i} className="dot" style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%`, background: fills[kind(i)], boxShadow: `0 6px 16px -4px ${fills[kind(i)]}`, transitionDelay: `${i * 18}ms` }} />
        ))}
        {step === 1 && <div className="pop absolute inset-x-0 bottom-4 h-7 font-medium">{names.map(([n, x]) => <span key={n} className="absolute bottom-0 -translate-x-1/2" style={{ left: `${x}%` }}>{n}</span>)}</div>}
      </div>
      <div className="reveal-3 flex flex-col gap-2.5">
        {process.map((p, i) => {
          const on = i === step;
          return (
            <button key={p.step} type="button" aria-pressed={on} onClick={() => setStep(i)} className={`group flex gap-5 rounded-3xl border p-5 text-left transition-[background-color,border-color,transform] duration-400 ease-out-soft hover:translate-x-1.5 md:p-6.5 ${on ? "border-mint-strong bg-mint" : "border-transparent"}`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-full font-semibold transition-transform duration-500 ease-out-soft group-hover:scale-110 ${on ? "bg-(image:--fill-gradient) text-white" : "bg-mint-strong"}`}>{i + 1}</span>
              <span><span className="block text-2xl leading-[1.4] font-semibold tracking-[-0.025em] md:text-[1.75rem]">{p.title}</span><span className="text-muted">{p.text}</span></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
