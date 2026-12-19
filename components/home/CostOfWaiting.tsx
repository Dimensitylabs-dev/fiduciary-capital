"use client";

import { useState } from "react";
import { inr } from "@/lib/finance";
import { goals, planFor, yearsText } from "@/lib/goals";

const shown = goals.filter((g) => ["education", "home", "wedding", "car", "vacation"].includes(g.id));

/** Each panel opens to show what today's price becomes by the time the goal arrives. */
export function CostOfWaiting() {
  const [open, setOpen] = useState(shown[0].id);
  return (
    <div className="flex flex-col gap-3 md:h-[380px] md:flex-row">
      {shown.map((g) => {
        const on = open === g.id;
        return (
          <button
            key={g.id}
            type="button"
            aria-expanded={on}
            onClick={() => setOpen(g.id)}
            onMouseEnter={() => setOpen(g.id)}
            onFocus={() => setOpen(g.id)}
            className={`relative flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] border p-7 text-left transition-[flex-grow,color,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 md:min-w-0 md:basis-0 ${on ? "border-transparent text-white md:grow-[3.6]" : "border-line bg-raised md:grow"}`}
          >
            <span aria-hidden className={`absolute -inset-px bg-(image:--deep-gradient) transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
            <span className="relative block text-[1.375rem] leading-tight font-medium"><g.icon aria-hidden className={`mb-5 size-9.5 ${on ? "" : "text-brand"}`} strokeWidth={1.4} />{g.label}</span>
            {on && (
              <span className="pop relative block w-80 max-w-full text-white/90">
                {inr(g.amount.def)} today could be
                <span className="figure my-1 block text-5xl leading-[1.1] tracking-[-0.045em]! text-white md:text-6xl">{inr(planFor(g, g.amount.def, g.years.def).target)}</span>
                in {yearsText(g.years.def)}, at {g.inflation}% inflation
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
