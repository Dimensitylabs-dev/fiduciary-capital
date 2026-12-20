export const inr = (n: number) => {
  n = Math.round(n);
  if (n >= 1e7) return "₹" + (n / 1e7).toFixed(2) + " Cr";
  if (n >= 1e5) return "₹" + (n / 1e5).toFixed(2) + " L";
  return "₹" + n.toLocaleString("en-IN");
};

/** Future value of a monthly SIP (annuity due, monthly compounding). */
export const fv = (m: number, r: number, y: number) => {
  const i = r / 1200, n = y * 12;
  return i ? m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : m * n;
};
/** Monthly SIP needed to reach a target. */
export const sipFor = (t: number, r: number, y: number) => {
  const i = r / 1200, n = y * 12;
  return i ? t / (((Math.pow(1 + i, n) - 1) / i) * (1 + i)) : t / n;
};

export type Field = { k: string; label: string; def: number; max: number; step: number; fmt: (v: number) => string };
export type Result = { rows: [string, number, boolean?][]; plot: [number, number, number] };
export type Calc = { id: string; name: string; fields: Field[]; calc: (v: Record<string, number>) => Result };

const yrs = (v: number) => v + " yrs";
const pct = (v: number) => v + "%";

const goal = (id: string, name: string, cost: number, cmax: number, years: number): Calc => ({
  id, name,
  fields: [
    { k: "cost", label: "Cost today", def: cost, max: cmax, step: cmax / 100 >= 1e4 ? 10000 : 1000, fmt: inr },
    { k: "y", label: "Years to goal", def: years, max: 40, step: 1, fmt: yrs },
    { k: "inf", label: "Inflation", def: 6, max: 10, step: 0.5, fmt: pct },
    { k: "r", label: "Expected return", def: 12, max: 16, step: 0.5, fmt: pct },
  ],
  calc: (v) => {
    const t = v.cost * Math.pow(1 + v.inf / 100, v.y), m = sipFor(t, v.r, v.y);
    return { rows: [["Future cost", t], ["Monthly SIP needed", m, true], ["Total you invest", m * v.y * 12]], plot: [m, v.r, v.y] };
  },
});

export const CALCS: Calc[] = [
  {
    id: "sip", name: "SIP",
    fields: [
      { k: "m", label: "Monthly investment", def: 10000, max: 200000, step: 1000, fmt: inr },
      { k: "y", label: "Duration", def: 15, max: 40, step: 1, fmt: yrs },
      { k: "r", label: "Expected return", def: 12, max: 16, step: 0.5, fmt: pct },
    ],
    calc: (v) => {
      const t = fv(v.m, v.r, v.y), i = v.m * v.y * 12;
      return { rows: [["Amount invested", i], ["Estimated value", t, true], ["Estimated gain", t - i]], plot: [v.m, v.r, v.y] };
    },
  },
  goal("education", "Child education", 2500000, 20000000, 15),
  goal("wedding", "Child wedding", 2000000, 20000000, 18),
  goal("home", "Dream home", 8000000, 50000000, 10),
  goal("car", "Dream car", 1000000, 10000000, 5),
  goal("vacation", "Dream vacation", 500000, 5000000, 5),
  {
    id: "retirement", name: "Retirement",
    fields: [
      { k: "exp", label: "Monthly expense today", def: 50000, max: 300000, step: 5000, fmt: inr },
      { k: "y", label: "Years to retire", def: 25, max: 40, step: 1, fmt: yrs },
      { k: "inf", label: "Inflation", def: 6, max: 10, step: 0.5, fmt: pct },
      { k: "r", label: "Expected return", def: 12, max: 16, step: 0.5, fmt: pct },
    ],
    calc: (v) => {
      const e = v.exp * Math.pow(1 + v.inf / 100, v.y), c = e * 12 * 25, m = sipFor(c, v.r, v.y);
      return { rows: [["Monthly expense then", e], ["Corpus needed (25× yearly)", c], ["Monthly SIP needed", m, true]], plot: [m, v.r, v.y] };
    },
  },
  goal("custom", "Custom goal", 1000000, 50000000, 10),
];
