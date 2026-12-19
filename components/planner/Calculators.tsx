"use client";

import { AnimatePresence, motion } from "motion/react";
import { Calculator } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { inr, sipFutureValue } from "@/lib/finance";
import { DEFAULT_RETURN, goals, planFor, planSummary, yearsText, type Goal } from "@/lib/goals";
import { Amount } from "../ui/Amount";
import { ButtonLink } from "../ui/Button";
import { GrowthChart } from "../ui/GrowthChart";
import { Slider } from "../ui/Slider";

const tabs = [{ id: "sip", label: "SIP", icon: Calculator }, ...goals.map(({ id, label, icon }) => ({ id: id as string, label, icon }))];
const pct = (n: number) => `${n}%`;

export function Calculators() {
  const [active, setActive] = useState("sip");

  // Links such as /calculators#retirement open the right calculator.
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      if (tabs.some((t) => t.id === h)) setActive(h);
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const goal = goals.find((g) => g.id === active);
  return (
    <div className="grid gap-8 lg:grid-cols-[13.5rem_1fr] lg:gap-12">
      <fieldset className="min-w-0">
        <legend className="sr-only">Choose a calculator</legend>
        <div className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none] lg:sticky lg:top-28 lg:flex-col lg:items-start">
          {tabs.map((t) => (
            <label key={t.id} className={`pill shrink-0 !gap-3 !px-4 ${active === t.id ? "text-white" : "text-muted hover:text-ink"}`}>
              <input type="radio" name="calculator" className="sr-only" checked={active === t.id} onChange={() => { setActive(t.id); history.replaceState(null, "", `#${t.id}`); }} />
              {active === t.id && <motion.span layoutId="calc-tab" className="absolute inset-0 bg-(image:--fill-gradient)" style={{ borderRadius: 99 }} transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <t.icon aria-hidden className="relative size-5" strokeWidth={1.6} />
              <span className="relative">{t.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="min-w-0">
          {goal ? <GoalCalculator goal={goal} /> : <SipCalculator />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const panel = "glow-card grid gap-10 p-5 md:p-10 xl:grid-cols-2 xl:gap-14";

function Result({ label, value, compact, rows }: { label: string; value: number; compact?: boolean; rows: [string, number][] }) {
  return (
    <div>
      <p className="text-muted">{label}</p>
      <p className="figure-xl grad-text mt-1 w-fit"><Amount value={value} compact={compact} /></p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {rows.map(([l, v]) => <div key={l} className="flex justify-between gap-4 py-3"><dt className="text-muted">{l}</dt><dd><Amount value={v} /></dd></div>)}
      </dl>
    </div>
  );
}

function SipCalculator() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(DEFAULT_RETURN);
  const [stepUp, setStepUp] = useState(0);
  const r = useMemo(() => sipFutureValue(monthly, rate, years, stepUp), [monthly, rate, years, stepUp]);
  const data = useMemo(() => [{ year: 0, invested: 0, value: 0 }, ...r.yearly], [r]);
  return (
    <>
      <h2 className="title-sub">SIP calculator</h2>
      <p className="lead mt-3 mb-8 max-w-[55ch]">See what a fixed monthly investment could grow into.</p>
      <div className={panel}>
        <div className="space-y-7">
          <Slider label="Monthly investment" value={monthly} onChange={setMonthly} min={500} max={200000} step={500} format={(n) => inr(n, false)} />
          <Slider label="Years to invest" value={years} onChange={(n) => setYears(Math.round(n))} min={1} max={40} format={yearsText} />
          <Slider label="Expected yearly return" value={rate} onChange={setRate} min={4} max={15} step={0.5} format={pct} />
          <Slider label="Increase SIP every year by" value={stepUp} onChange={setStepUp} min={0} max={25} format={pct} />
        </div>
        <div className="space-y-9">
          <Result label={`Estimated value after ${yearsText(years)}`} value={r.value} rows={[["You invest", r.invested], ["Estimated gain", r.gains]]} />
          <GrowthChart data={data} className="h-52" summary={`A monthly SIP of ${inr(monthly, false)} for ${yearsText(years)} at ${rate}% could grow to ${inr(r.value)}.`} />
        </div>
      </div>
    </>
  );
}

function GoalCalculator({ goal }: { goal: Goal }) {
  const [amount, setAmount] = useState(goal.amount.def);
  const [years, setYears] = useState(goal.years.def);
  const [saved, setSaved] = useState(0);
  const [inflation, setInflation] = useState(goal.inflation);
  const [rate, setRate] = useState(DEFAULT_RETURN);
  const plan = useMemo(() => planFor(goal, amount, years, { saved, rate, inflation }), [goal, amount, years, saved, rate, inflation]);
  return (
    <>
      <h2 className="title-sub">{goal.id === "custom" ? "Any other goal" : `${goal.label} calculator`}</h2>
      <p className="lead mt-3 mb-8 max-w-[55ch]">{goal.text}</p>
      <div className={panel}>
        <div className="space-y-7">
          <Slider label={goal.amountLabel} value={amount} onChange={setAmount} min={goal.amount.min} max={goal.amount.max} step={goal.amount.step} format={(n) => inr(n)} />
          <Slider label={goal.yearsLabel} value={years} onChange={(n) => setYears(Math.round(n))} min={1} max={goal.years.max} format={yearsText} />
          <Slider label="Already saved for this" value={saved} onChange={setSaved} min={0} max={goal.id === "retirement" ? 50000000 : goal.amount.max} step={25000} format={(n) => inr(n)} />
          {goal.id !== "wealth" && <Slider label="Expected yearly inflation" value={inflation} onChange={setInflation} min={2} max={14} step={0.5} format={pct} />}
          <Slider label="Expected yearly return" value={rate} onChange={setRate} min={4} max={15} step={0.5} format={pct} />
        </div>
        <div className="space-y-9">
          <Result label="Monthly SIP you would need" value={plan.monthlySip} compact={false} rows={[[plan.targetLabel, plan.target], ["Total you would put in", plan.invested]]} />
          <GrowthChart data={plan.yearly} className="h-52" summary={planSummary(goal, amount, years, plan)} />
          <ButtonLink href={`/plan?goal=${goal.id}&amount=${amount}&years=${years}`}>Continue with this plan</ButtonLink>
        </div>
      </div>
    </>
  );
}
