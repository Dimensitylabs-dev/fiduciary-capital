import { Car, Gem, GraduationCap, Home, Palmtree, Plane, Sprout, Target, type LucideIcon } from "lucide-react";
import { goalPlan, inr, retirementPlan } from "./finance";

export type GoalId = "education" | "retirement" | "home" | "wedding" | "car" | "vacation" | "wealth" | "custom";

type Range = { def: number; min: number; max: number; step: number };

export type Goal = {
  id: GoalId;
  label: string;
  /** Reads naturally after "plan for" */
  phrase: string;
  icon: LucideIcon;
  text: string;
  amountLabel: string;
  amount: Range;
  yearsLabel: string;
  years: { def: number; max: number };
  inflation: number;
};

export const goals: Goal[] = [
  { id: "education", label: "Child's education", phrase: "your child's education", icon: GraduationCap, text: "Higher education costs tend to rise faster than general inflation, so the target moves every year.", amountLabel: "What the course costs today", amount: { def: 2500000, min: 200000, max: 10000000, step: 50000 }, yearsLabel: "Years until you need it", years: { def: 12, max: 25 }, inflation: 10 },
  { id: "retirement", label: "Retirement", phrase: "retirement", icon: Palmtree, text: "Work out the corpus that keeps your household running after the salary stops.", amountLabel: "Your monthly expenses today", amount: { def: 50000, min: 10000, max: 500000, step: 5000 }, yearsLabel: "Years until you retire", years: { def: 25, max: 40 }, inflation: 6 },
  { id: "home", label: "Home", phrase: "a home", icon: Home, text: "Plan the down payment, or the whole house, for the address you want.", amountLabel: "Amount you need in today's prices", amount: { def: 3000000, min: 500000, max: 50000000, step: 100000 }, yearsLabel: "Years until you buy", years: { def: 8, max: 25 }, inflation: 6 },
  { id: "wedding", label: "Child's wedding", phrase: "your child's wedding", icon: Gem, text: "Pay for the celebration without reaching into your retirement savings.", amountLabel: "What the wedding costs today", amount: { def: 2000000, min: 200000, max: 10000000, step: 50000 }, yearsLabel: "Years until the wedding", years: { def: 18, max: 30 }, inflation: 7 },
  { id: "car", label: "Car", phrase: "a car", icon: Car, text: "Drive home a car your plan has paid for, instead of a loan.", amountLabel: "What the car costs today", amount: { def: 1500000, min: 300000, max: 20000000, step: 50000 }, yearsLabel: "Years until you buy", years: { def: 4, max: 15 }, inflation: 5 },
  { id: "vacation", label: "Vacation", phrase: "a vacation", icon: Plane, text: "Book the big trip with money you set aside for it, month by month.", amountLabel: "What the trip costs today", amount: { def: 600000, min: 50000, max: 5000000, step: 25000 }, yearsLabel: "Years until you travel", years: { def: 3, max: 10 }, inflation: 6 },
  { id: "wealth", label: "Wealth", phrase: "long-term wealth", icon: Sprout, text: "Pick a target amount and see the monthly investment that could build it.", amountLabel: "The amount you want to build", amount: { def: 10000000, min: 500000, max: 100000000, step: 500000 }, yearsLabel: "Years to invest", years: { def: 15, max: 40 }, inflation: 0 },
  { id: "custom", label: "Something else", phrase: "your own goal", icon: Target, text: "Any plan with a price and a date: a business, a sabbatical, a parent's care.", amountLabel: "What it costs today", amount: { def: 1000000, min: 50000, max: 50000000, step: 50000 }, yearsLabel: "Years until you need it", years: { def: 7, max: 30 }, inflation: 6 },
];

export const getGoal = (id?: string | null) => goals.find((g) => g.id === id);

export const DEFAULT_RETURN = 12;
const RETIRE_AGE = 60;
export const PLAN_TILL_AGE = 85;
const RETURN_AFTER_RETIREMENT = 7;

export type Point = { year: number; invested: number; value: number };
export type Plan = { target: number; targetLabel: string; monthlySip: number; lumpSum: number; invested: number; yearly: Point[] };

/** One calculation for every goal, so the home page, the planner and the calculators always agree. */
export function planFor(goal: Goal, amount: number, years: number, opts: { saved?: number; rate?: number; inflation?: number } = {}): Plan {
  const { saved = 0, rate = DEFAULT_RETURN, inflation = goal.inflation } = opts;
  if (goal.id === "retirement") {
    const r = retirementPlan({ age: RETIRE_AGE - years, retireAge: RETIRE_AGE, lifeExpectancy: PLAN_TILL_AGE, monthlyExpense: amount, inflationPct: inflation, preReturnPct: rate, postReturnPct: RETURN_AFTER_RETIREMENT, savingsToday: saved });
    return { target: r.corpus, targetLabel: "Corpus you need at retirement", monthlySip: r.monthlySip, lumpSum: r.shortfall / Math.pow(1 + rate / 100, years), invested: r.monthlySip * years * 12 + saved, yearly: [{ year: 0, invested: saved, value: saved }, ...r.yearly] };
  }
  const r = goalPlan(amount, years, inflation, rate, saved);
  return { target: r.futureCost, targetLabel: goal.id === "wealth" ? "Your target" : `What it may cost in ${yearsText(years)}`, monthlySip: r.monthlySip, lumpSum: r.lumpSum, invested: r.totalInvested + saved, yearly: [{ year: 0, invested: saved, value: saved }, ...r.yearly] };
}

export const yearsText = (n: number) => `${n} ${n === 1 ? "year" : "years"}`;

export function planSummary(goal: Goal, amount: number, years: number, plan: Plan) {
  return `Goal: ${goal.label}. ${goal.amountLabel}: ${inr(amount)}. Time: ${yearsText(years)}. ${plan.targetLabel}: ${inr(plan.target)}. Estimated monthly SIP: ${inr(plan.monthlySip, false)}.`;
}
