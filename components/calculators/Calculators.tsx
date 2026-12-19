"use client";

import { AnimatePresence, motion } from "motion/react";
import { Car, Gem, GraduationCap, Home, Palmtree, Plane, Sprout, Target, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { goalPlan, inr, retirementPlan, sipFutureValue } from "@/lib/finance";
import { AnimatedValue, Donut, GrowthBars, Slider } from "./parts";
import { GoalScene, type SceneKind } from "./GoalScene";

type GoalKind = Exclude<SceneKind, "sip" | "retirement">;

type GoalDef = {
  id: SceneKind;
  label: string;
  icon: LucideIcon;
  goalLabel: string;
  blurb: string;
  cost?: { label: string; def: number; min: number; max: number; step: number };
  years?: { def: number; max: number };
  inflation?: number;
};

export const calculators: GoalDef[] = [
  { id: "sip", label: "SIP Wealth", icon: Sprout, goalLabel: "wealth goal", blurb: "See how a monthly SIP compounds into long-term wealth." },
  { id: "education", label: "Child Education", icon: GraduationCap, goalLabel: "child's education", blurb: "Plan for higher education costs that rise faster than inflation.", cost: { label: "Course cost today", def: 2500000, min: 200000, max: 10000000, step: 50000 }, years: { def: 12, max: 25 }, inflation: 10 },
  { id: "wedding", label: "Child Wedding", icon: Gem, goalLabel: "child's wedding", blurb: "Give your child a wedding to remember without touching your retirement.", cost: { label: "Wedding cost today", def: 2000000, min: 200000, max: 10000000, step: 50000 }, years: { def: 18, max: 30 }, inflation: 7 },
  { id: "retirement", label: "Retirement", icon: Palmtree, goalLabel: "retirement", blurb: "Work out the corpus that keeps your lifestyle going after you stop working." },
  { id: "home", label: "Dream Home", icon: Home, goalLabel: "dream home", blurb: "Plan the down payment, or the whole home, for the address you want.", cost: { label: "Home budget today", def: 8000000, min: 1000000, max: 50000000, step: 100000 }, years: { def: 8, max: 25 }, inflation: 6 },
  { id: "car", label: "Dream Car", icon: Car, goalLabel: "dream car", blurb: "Drive home your dream car, paid for by your plan instead of a loan.", cost: { label: "Car price today", def: 1500000, min: 300000, max: 20000000, step: 50000 }, years: { def: 4, max: 15 }, inflation: 5 },
  { id: "vacation", label: "Dream Vacation", icon: Plane, goalLabel: "dream vacation", blurb: "Book that once-in-a-lifetime trip with money that grew while you waited.", cost: { label: "Trip cost today", def: 600000, min: 50000, max: 5000000, step: 25000 }, years: { def: 3, max: 10 }, inflation: 6 },
  { id: "custom", label: "Custom Goal", icon: Target, goalLabel: "goal", blurb: "Any dream, any amount. Name it, price it and plan it.", cost: { label: "Goal cost today", def: 1000000, min: 50000, max: 50000000, step: 50000 }, years: { def: 7, max: 30 }, inflation: 6 },
];

export function Calculators({ initial = "sip", compact = false }: { initial?: SceneKind; compact?: boolean }) {
  const [active, setActive] = useState<SceneKind>(initial);

  // Allow deep links such as /calculators#retirement
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "") as SceneKind;
      if (calculators.some((c) => c.id === h)) setActive(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const def = calculators.find((c) => c.id === active)!;

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:px-0">
        <div role="tablist" aria-label="Choose a calculator" className="mx-auto flex w-max gap-1 rounded-full border border-line bg-[var(--surface)] p-1.5 lg:w-fit lg:flex-wrap lg:justify-center">
          {calculators.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={`relative flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[0.85rem] font-semibold whitespace-nowrap transition-colors ${
                active === c.id ? "text-white" : "text-muted hover:text-[var(--ink)]"
              }`}
            >
              {active === c.id && (
                <motion.span layoutId="calc-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-peacock-500" transition={{ type: "spring", damping: 26, stiffness: 300 }} />
              )}
              <c.icon className="relative size-4" />
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="text-muted mx-auto mb-8 max-w-xl text-center">{def.blurb}</p>
          {active === "sip" ? <SipCalc /> : active === "retirement" ? <RetirementCalc /> : <GoalCalc def={def} kind={active as GoalKind} />}
        </motion.div>
      </AnimatePresence>

      {!compact && (
        <p className="text-muted mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed">
          Calculations are illustrative, assume constant returns and inflation, and are not a promise of future returns. Mutual fund investments are subject to market
          risks; read all scheme-related documents carefully. <Link href="/contact" className="font-semibold text-brand-500 underline-offset-2 hover:underline">Talk to us</Link> for a personalised plan.
        </p>
      )}
    </div>
  );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`surface rounded-[1.75rem] p-6 md:p-8 ${className}`}>{children}</div>;
}

function ResultHero({ label, value, sub }: { label: string; value: number; sub?: ReactNode }) {
  return (
    <div className="noise relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white">
      <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-peacock-400/40 blur-3xl" />
      <p className="relative text-xs font-semibold tracking-wider text-white/70 uppercase">{label}</p>
      <p className="relative mt-2 text-4xl font-bold tracking-tight md:text-5xl">
        <AnimatedValue value={value} />
      </p>
      {sub && <div className="relative mt-2 text-sm text-white/75">{sub}</div>}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-[var(--surface-2)] p-4">
      <p className="text-muted text-xs">{label}</p>
      <p className="mt-1 text-lg font-bold">
        <AnimatedValue value={value} />
      </p>
    </div>
  );
}

const pct = (n: number) => `${n}%`;
const yrs = (n: number) => `${n} yrs`;

function SipCalc() {
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);
  const [step, setStep] = useState(0);
  const r = useMemo(() => sipFutureValue(monthly, rate, years, step), [monthly, rate, years, step]);
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Panel className="space-y-7">
        <Slider label="Monthly SIP" value={monthly} onChange={setMonthly} min={500} max={200000} step={500} format={(n) => inr(n)} suffix="₹" />
        <Slider label="Expected return (p.a.)" value={rate} onChange={setRate} min={4} max={18} step={0.5} format={pct} suffix="%" />
        <Slider label="Investment period" value={years} onChange={setYears} min={1} max={40} format={yrs} suffix="yrs" />
        <Slider label="Annual step-up" value={step} onChange={setStep} min={0} max={25} format={pct} suffix="%" />
        <Donut invested={r.invested} gains={r.gains} />
      </Panel>
      <div className="space-y-5">
        <ResultHero label={`Estimated value in ${years} years`} value={r.value} sub={<>That is <b className="text-peacock-200">{(r.value / Math.max(r.invested, 1)).toFixed(1)}×</b> what you put in.</>} />
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Total invested" value={r.invested} />
          <Stat label="Wealth gained" value={r.gains} />
        </div>
        <GoalScene kind="sip" years={years} goalLabel="wealth goal" replayKey={`${monthly}-${rate}-${years}-${step}`} />
        <Panel className="!p-5">
          <GrowthBars data={r.yearly} />
        </Panel>
      </div>
    </div>
  );
}

function GoalCalc({ def, kind }: { def: GoalDef; kind: GoalKind }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState(def.cost!.def);
  const [years, setYears] = useState(def.years!.def);
  const [inflation, setInflation] = useState(def.inflation ?? 6);
  const [rate, setRate] = useState(12);
  const [saved, setSaved] = useState(0);
  const r = useMemo(() => goalPlan(cost, years, inflation, rate, saved), [cost, years, inflation, rate, saved]);
  const label = kind === "custom" && name.trim() ? name.trim() : def.goalLabel;
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Panel className="space-y-7">
        {kind === "custom" && (
          <div>
            <label htmlFor="goal-name" className="text-sm font-medium">Name your goal</label>
            <input
              id="goal-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Start my own café"
              maxLength={40}
              className="mt-2 w-full rounded-xl border border-line bg-[var(--surface-2)] px-4 py-3 text-sm outline-none focus:border-brand-400"
            />
          </div>
        )}
        <Slider label={def.cost!.label} value={cost} onChange={setCost} min={def.cost!.min} max={def.cost!.max} step={def.cost!.step} format={(n) => inr(n)} suffix="₹" />
        <Slider label="Years to goal" value={years} onChange={setYears} min={1} max={def.years!.max} format={yrs} suffix="yrs" />
        <Slider label="Expected inflation" value={inflation} onChange={setInflation} min={2} max={14} step={0.5} format={pct} suffix="%" />
        <Slider label="Expected return (p.a.)" value={rate} onChange={setRate} min={4} max={18} step={0.5} format={pct} suffix="%" />
        <Slider label="Already saved for this" value={saved} onChange={setSaved} min={0} max={def.cost!.max} step={def.cost!.step} format={(n) => inr(n)} suffix="₹" />
      </Panel>
      <div className="space-y-5">
        <GoalScene kind={kind} years={years} goalLabel={label} replayKey={`${cost}-${years}-${inflation}-${rate}-${saved}`} />
        <ResultHero
          label="Monthly SIP needed"
          value={r.monthlySip}
          sub={r.shortfall === 0 ? <>Great news: your savings already cover this goal.</> : <>Or a one-time investment of about <b className="text-peacock-200">{inr(r.lumpSum)}</b> today.</>}
        />
        <div className="grid grid-cols-2 gap-3">
          <Stat label={`Cost after ${years} yrs`} value={r.futureCost} />
          <Stat label="Total you invest" value={r.totalInvested + saved} />
        </div>
        {r.yearly.length > 0 && r.shortfall > 0 && (
          <Panel className="!p-5">
            <GrowthBars data={r.yearly} />
          </Panel>
        )}
      </div>
    </div>
  );
}

function RetirementCalc() {
  const [age, setAge] = useState(32);
  const [retireAge, setRetireAge] = useState(60);
  const [life, setLife] = useState(85);
  const [expense, setExpense] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [pre, setPre] = useState(12);
  const [post, setPost] = useState(7);
  const [saved, setSaved] = useState(500000);
  const ra = Math.max(retireAge, age + 1);
  const le = Math.max(life, ra + 1);
  const r = useMemo(
    () => retirementPlan({ age, retireAge: ra, lifeExpectancy: le, monthlyExpense: expense, inflationPct: inflation, preReturnPct: pre, postReturnPct: post, savingsToday: saved }),
    [age, ra, le, expense, inflation, pre, post, saved],
  );
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Panel className="space-y-6">
        <Slider label="Your age" value={age} onChange={setAge} min={18} max={65} format={yrs} suffix="yrs" />
        <Slider label="Retirement age" value={ra} onChange={setRetireAge} min={40} max={75} format={yrs} suffix="yrs" />
        <Slider label="Plan till age" value={le} onChange={setLife} min={60} max={100} format={yrs} suffix="yrs" />
        <Slider label="Monthly expenses today" value={expense} onChange={setExpense} min={10000} max={500000} step={5000} format={(n) => inr(n)} suffix="₹" />
        <Slider label="Expected inflation" value={inflation} onChange={setInflation} min={2} max={12} step={0.5} format={pct} suffix="%" />
        <Slider label="Return before retirement" value={pre} onChange={setPre} min={4} max={16} step={0.5} format={pct} suffix="%" />
        <Slider label="Return after retirement" value={post} onChange={setPost} min={3} max={12} step={0.5} format={pct} suffix="%" />
        <Slider label="Retirement savings so far" value={saved} onChange={setSaved} min={0} max={50000000} step={100000} format={(n) => inr(n)} suffix="₹" />
      </Panel>
      <div className="space-y-5">
        <GoalScene kind="retirement" years={r.yearsToRetire} goalLabel="retirement" replayKey={`${age}-${ra}-${le}-${expense}-${inflation}-${pre}-${post}-${saved}`} />
        <ResultHero label="Retirement corpus you need" value={r.corpus} sub={<>To cover <b className="text-peacock-200">{inr(r.expenseAtRetirement)}</b> a month at {ra}, rising with inflation till {le}.</>} />
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Monthly SIP needed" value={r.monthlySip} />
          <Stat label="Your savings will grow to" value={r.savingsFuture} />
        </div>
        {r.shortfall > 0 && (
          <Panel className="!p-5">
            <GrowthBars data={r.yearly} />
          </Panel>
        )}
      </div>
    </div>
  );
}
