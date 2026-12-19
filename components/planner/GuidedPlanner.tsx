"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { inr } from "@/lib/finance";
import { DEFAULT_RETURN, getGoal, goals, PLAN_TILL_AGE, planFor, planSummary, yearsText, type Goal } from "@/lib/goals";
import { site, whatsappLink } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import { Accent } from "../ui/Accent";
import { Amount } from "../ui/Amount";
import { Arrow, buttonStyles } from "../ui/Button";
import { GrowthChart } from "../ui/GrowthChart";
import { Slider } from "../ui/Slider";
import { EnquiryForm } from "./EnquiryForm";

const steps = ["Choose a goal", "Amount and time", "Your plan"];
const clamp = (raw: string | null, min: number, max: number, def: number) => {
  const n = Number(raw);
  return raw && Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : def;
};

export function GuidedPlanner() {
  const params = useSearchParams();
  const preset = getGoal(params.get("goal"));
  const [goal, setGoal] = useState<Goal>(preset ?? goals[0]);
  const [amount, setAmount] = useState(clamp(params.get("amount"), goal.amount.min, goal.amount.max, goal.amount.def));
  const [years, setYears] = useState(clamp(params.get("years"), 1, goal.years.max, goal.years.def));
  const [saved, setSaved] = useState(0);
  const [rate, setRate] = useState(DEFAULT_RETURN);
  const [inflation, setInflation] = useState(goal.inflation);
  const [step, setStep] = useState(preset ? (params.get("amount") ? 2 : 1) : 0);
  const moved = useRef(false);

  const plan = useMemo(() => planFor(goal, amount, years, { saved, rate, inflation }), [goal, amount, years, saved, rate, inflation]);
  const summary = planSummary(goal, amount, years, plan);

  // When a new step mounts, move focus to its heading so keyboard and screen reader users follow along.
  const heading = useCallback((el: HTMLHeadingElement | null) => {
    if (!el || !moved.current) return;
    moved.current = false;
    el.focus({ preventScroll: true });
    document.getElementById("planner")?.scrollIntoView({ block: "start" });
  }, []);

  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };
  const pick = (g: Goal) => {
    setGoal(g);
    setAmount(g.amount.def);
    setYears(g.years.def);
    setInflation(g.inflation);
    setSaved(0);
    go(1);
  };

  return (
    <div id="planner">
      <ol className="enter grid grid-cols-3 gap-3">
        {steps.map((s, i) => (
          <li key={s}>
            <button type="button" disabled={i > step} onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className="group flex min-h-11 w-full flex-col items-stretch justify-start text-left">
              <span className="block h-1 overflow-hidden rounded-full bg-mint-strong transition-transform duration-300 group-enabled:group-hover:scale-y-180">
                <motion.span className="block h-full origin-left rounded-full bg-[linear-gradient(90deg,#0078bc,#1f9d62)]" initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }} />
              </span>
              <span className={`mt-3 block text-sm md:text-base ${i === step ? "text-ink" : "text-muted"}`}>{i + 1}. {s}</span>
            </button>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="pt-14">
          {step === 0 && (
            <>
              <h2 ref={heading} tabIndex={-1} className="title-lg outline-none">What are you <Accent>planning for?</Accent></h2>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {goals.map((g, i) => (
                  <button key={g.id} type="button" onClick={() => pick(g)} className="card pop flex items-center gap-5 p-5 text-left text-xl font-medium sm:flex-col sm:items-start sm:justify-between sm:gap-13 sm:p-6.5" style={{ "--d": `${0.06 * i}s` } as React.CSSProperties}>
                    <span className="badge"><g.icon aria-hidden className="size-7" strokeWidth={1.5} /></span>
                    <ArrowUpRight aria-hidden className="go absolute top-6 right-5.5 size-6" />
                    {g.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 ref={heading} tabIndex={-1} className="title-lg max-w-[760px] outline-none">Plan for <Accent>{goal.phrase}</Accent></h2>
              <div className="pop mt-10 max-w-[720px]">
                <div className="glow-card p-[clamp(20px,4vw,44px)]">
                  <div className="space-y-9">
                    <Slider label={goal.amountLabel} value={amount} onChange={setAmount} min={goal.amount.min} max={goal.amount.max} step={goal.amount.step} format={(n) => inr(n)} />
                    <Slider label={goal.yearsLabel} value={years} onChange={(n) => setYears(Math.round(n))} min={1} max={goal.years.max} format={yearsText} />
                  </div>
                  <div className="mt-11 flex flex-wrap gap-3">
                    <button type="button" onClick={() => go(2)} className={buttonStyles.primary}>See my plan<Arrow /></button>
                    <button type="button" onClick={() => go(0)} className={buttonStyles.quiet}>Change goal</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 ref={heading} tabIndex={-1} className="title-lg outline-none">Your plan for <Accent>{goal.phrase}</Accent></h2>
              <div className="pop mt-10">
                <div className="glow-card !rounded-[36px] p-[clamp(20px,3.4vw,48px)]">
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-16 gap-y-10">
                    <div className="min-w-0">
                      <p className="text-muted">Monthly SIP you would need</p>
                      <p className="figure-xl grad-text mt-1 w-fit md:text-[clamp(3.5rem,6.4vw,5.5rem)]"><Amount value={plan.monthlySip} compact={false} /></p>
                      {plan.monthlySip === 0 && <p className="mt-2 text-leaf">What you have saved already covers this goal.</p>}
                      <dl className="mt-7 border-b border-line">
                        {[[plan.targetLabel, plan.target], ["Total you would put in", plan.invested], ["Or invest once, today", plan.lumpSum]].map(([l, v]) => (
                          <div key={l as string} className="flex justify-between gap-4 border-t border-line py-3.5 transition-[padding,background-color] duration-400 ease-out-soft hover:bg-glow hover:px-2.5"><dt className="text-muted">{l}</dt><dd><Amount value={v as number} className="whitespace-nowrap" /></dd></div>
                        ))}
                      </dl>
                      <button type="button" onClick={() => go(1)} className="text-link mt-6">Change amount or time</button>
                    </div>
                    <div className="flex min-w-0 flex-col justify-end"><GrowthChart data={plan.yearly} className="h-56 md:h-[280px]" summary={summary} /></div>
                  </div>
                  <details className="faq mt-8 !border-0 !py-0">
                    <summary className="!w-fit !text-base text-brand">Add savings or change the assumptions</summary>
                    <div className="grid gap-x-12 gap-y-8 pt-6 pb-2 md:grid-cols-2">
                      <Slider label="Already saved for this" value={saved} onChange={setSaved} min={0} max={goal.id === "retirement" ? 50000000 : goal.amount.max} step={25000} format={(n) => inr(n)} />
                      <Slider label="Expected yearly return" value={rate} onChange={setRate} min={4} max={15} step={0.5} format={(n) => `${n}%`} />
                      {goal.id !== "wealth" && <Slider label="Expected yearly inflation" value={inflation} onChange={setInflation} min={2} max={14} step={0.5} format={(n) => `${n}%`} />}
                    </div>
                  </details>
                  <p className="mt-7 text-[0.95rem] leading-[1.55] text-muted">
                    Illustration only, assuming {rate}% yearly returns{goal.id !== "wealth" && ` and ${inflation}% inflation`}.{goal.id === "retirement" && ` The corpus covers 25 years after retirement, for example from 60 to ${PLAN_TILL_AGE}.`} Returns are not guaranteed. {site.disclaimer}
                  </p>
                </div>
              </div>
              <div className="mt-18 grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-18 gap-y-10">
                <div>
                  <p className="eyebrow">Next step</p>
                  <h3 className="title-sub">Talk it through <Accent>with us</Accent></h3>
                  <p className="mt-4 max-w-[440px] text-muted">Send us this plan and we will call to discuss which investments could suit it. The figures above go with your message.</p>
                  <a href={whatsappLink(`Hello, I would like to discuss this plan. ${summary}`)} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.quiet} mt-7`}>Send it on WhatsApp</a>
                </div>
                <EnquiryForm plan={summary} cta="Send my plan" />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
