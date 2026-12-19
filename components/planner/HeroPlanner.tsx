"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { inr } from "@/lib/finance";
import { DEFAULT_RETURN, goals, planFor, planSummary, yearsText, type Goal } from "@/lib/goals";
import { site } from "@/lib/site";
import { Amount } from "../ui/Amount";
import { ButtonLink } from "../ui/Button";
import { GrowthChart } from "../ui/GrowthChart";
import { Slider } from "../ui/Slider";

const featured = goals.filter((g) => ["education", "retirement", "home", "car", "wealth"].includes(g.id));
const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** The opening: headline beside a working planner. The main button carries the visitor's figures into /plan. */
export function HeroPlanner() {
  const [goal, setGoal] = useState<Goal>(featured[0]);
  const [amount, setAmount] = useState(goal.amount.def);
  const [years, setYears] = useState(goal.years.def);
  const plan = useMemo(() => planFor(goal, amount, years), [goal, amount, years]);

  const pick = (g: Goal) => {
    setGoal(g);
    setAmount(g.amount.def);
    setYears(g.years.def);
  };

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-x-14 gap-y-12">
      <div className="min-w-0">
        <p className="tag enter mb-7" style={delay(0.05)}><span className="pulse" />AMFI-registered distributor · Vasai, Maharashtra</p>
        <h1 className="title-xl">
          <span className="line-up"><span>Know what</span></span>{" "}
          <span className="line-up"><span>your goal needs</span></span>{" "}
          <span className="line-up"><span className="accent grad-text">every month.</span></span>
        </h1>
        <p className="enter mt-8 max-w-[500px] text-xl leading-[1.55] text-muted" style={delay(0.55)}>Pick a goal and set the amount. Fiduciary Capital then helps you invest for it with mutual funds, insurance, bonds and more.</p>
        <div className="enter mt-9 flex flex-wrap gap-3" style={delay(0.7)}>
          <ButtonLink href={`/plan?goal=${goal.id}&amount=${amount}&years=${years}`}>Continue with this plan</ButtonLink>
          <ButtonLink href={site.phoneHref} variant="quiet">Call {site.phone}</ButtonLink>
        </div>
      </div>

      <div className="enter min-w-0" style={delay(0.4)}>
        <div className="glow-card px-3 pt-3 pb-2">
          <fieldset className="min-w-0 rounded-[30px] bg-page p-1.5">
            <legend className="sr-only">Choose a goal</legend>
            <div className="flex flex-wrap gap-1">
              {featured.map((g) => (
                <label key={g.id} className={`pill ${goal.id === g.id ? "text-white" : "text-muted hover:text-ink"}`}>
                  <input type="radio" name="hero-goal" checked={goal.id === g.id} onChange={() => pick(g)} className="sr-only" />
                  {goal.id === g.id && <motion.span layoutId="hero-goal" className="absolute inset-0 bg-(image:--fill-gradient) shadow-[0_10px_24px_-10px_rgba(0,112,176,.9)]" style={{ borderRadius: 99 }} transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <g.icon aria-hidden className="relative size-4.5" strokeWidth={1.7} />
                  <span className="relative">{g.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-5 px-3 pt-7 pb-4 sm:px-5.5">
            <Slider key={`${goal.id}-a`} label={goal.amountLabel} value={amount} onChange={setAmount} {...goal.amount} format={(n) => inr(n)} />
            <Slider key={`${goal.id}-y`} label={goal.yearsLabel} value={years} onChange={(n) => setYears(Math.round(n))} min={1} max={goal.years.max} format={yearsText} />
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t sm:flex-nowrap border-dashed border-line pt-5">
              <div>
                <p className="text-muted">Monthly SIP you would need</p>
                <p className="figure-xl grad-text mt-1 w-fit"><Amount value={plan.monthlySip} compact={false} /></p>
              </div>
              <p className="mb-2 text-muted sm:text-right">{plan.targetLabel}<Amount value={plan.target} className="block text-2xl whitespace-nowrap text-ink" /></p>
            </div>
            <GrowthChart data={plan.yearly} className="h-[190px]" summary={planSummary(goal, amount, years, plan)} />
          </div>
          <p className="px-3 pb-3.5 text-sm text-muted sm:px-5.5">Illustration only. Assumes {DEFAULT_RETURN}% yearly returns{goal.inflation ? ` and ${goal.inflation}% inflation` : ""}. Returns are not guaranteed.</p>
        </div>
      </div>
    </div>
  );
}
