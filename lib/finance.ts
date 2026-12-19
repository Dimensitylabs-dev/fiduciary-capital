// Pure financial maths used by the calculators. All rates are annual percentages.

export const fv = (pv: number, ratePct: number, years: number) => pv * Math.pow(1 + ratePct / 100, years);

/** Future value of a monthly SIP (payments at the start of each month). */
export function sipFutureValue(monthly: number, ratePct: number, years: number, stepUpPct = 0) {
  const i = ratePct / 100 / 12;
  let value = 0;
  let invested = 0;
  let sip = monthly;
  const yearly: { year: number; invested: number; value: number }[] = [];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      value = (value + sip) * (1 + i);
      invested += sip;
    }
    yearly.push({ year: y, invested, value });
    sip = sip * (1 + stepUpPct / 100);
  }
  return { value, invested, gains: value - invested, yearly };
}

/** Monthly SIP needed to reach a target in `years`. */
export function sipRequired(target: number, ratePct: number, years: number) {
  if (target <= 0 || years <= 0) return 0;
  const i = ratePct / 100 / 12;
  const n = years * 12;
  if (i === 0) return target / n;
  return (target * i) / ((Math.pow(1 + i, n) - 1) * (1 + i));
}

export type GoalResult = {
  futureCost: number;
  savingsFuture: number;
  shortfall: number;
  monthlySip: number;
  lumpSum: number;
  totalInvested: number;
  yearly: { year: number; invested: number; value: number }[];
};

export function goalPlan(costToday: number, years: number, inflationPct: number, returnPct: number, savingsToday = 0): GoalResult {
  const futureCost = fv(costToday, inflationPct, years);
  const savingsFuture = fv(savingsToday, returnPct, years);
  const shortfall = Math.max(0, futureCost - savingsFuture);
  const monthlySip = sipRequired(shortfall, returnPct, years);
  const lumpSum = shortfall / Math.pow(1 + returnPct / 100, years);
  const sim = sipFutureValue(monthlySip, returnPct, years);
  const yearly = sim.yearly.map((y) => ({ ...y, value: y.value + fv(savingsToday, returnPct, y.year), invested: y.invested + savingsToday }));
  return { futureCost, savingsFuture, shortfall, monthlySip, lumpSum, totalInvested: monthlySip * years * 12, yearly };
}

export function retirementPlan(opts: {
  age: number;
  retireAge: number;
  lifeExpectancy: number;
  monthlyExpense: number;
  inflationPct: number;
  preReturnPct: number;
  postReturnPct: number;
  savingsToday: number;
}) {
  const yearsToRetire = Math.max(1, opts.retireAge - opts.age);
  const yearsInRetirement = Math.max(1, opts.lifeExpectancy - opts.retireAge);
  const expenseAtRetirement = fv(opts.monthlyExpense, opts.inflationPct, yearsToRetire);
  // Corpus that funds inflation-rising withdrawals for the whole retirement (annuity due, real rate).
  const real = (1 + opts.postReturnPct / 100) / (1 + opts.inflationPct / 100) - 1;
  const annual = expenseAtRetirement * 12;
  const corpus = real === 0 ? annual * yearsInRetirement : annual * ((1 - Math.pow(1 + real, -yearsInRetirement)) / real) * (1 + real);
  const savingsFuture = fv(opts.savingsToday, opts.preReturnPct, yearsToRetire);
  const shortfall = Math.max(0, corpus - savingsFuture);
  const monthlySip = sipRequired(shortfall, opts.preReturnPct, yearsToRetire);
  const sim = sipFutureValue(monthlySip, opts.preReturnPct, yearsToRetire);
  const yearly = sim.yearly.map((y) => ({ ...y, value: y.value + fv(opts.savingsToday, opts.preReturnPct, y.year), invested: y.invested + opts.savingsToday }));
  return { yearsToRetire, yearsInRetirement, expenseAtRetirement, corpus, savingsFuture, shortfall, monthlySip, yearly };
}

/** Indian-style compact currency: ₹4.2 L, ₹1.35 Cr. */
export function inr(n: number, compact = true) {
  if (!isFinite(n)) return "₹0";
  const v = Math.round(n);
  if (compact) {
    if (Math.abs(v) >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(".00", "")} Cr`;
    if (Math.abs(v) >= 1e5) return `₹${(v / 1e5).toFixed(2).replace(".00", "")} L`;
  }
  return `₹${v.toLocaleString("en-IN")}`;
}
