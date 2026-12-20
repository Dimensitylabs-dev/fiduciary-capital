"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CALCS, fv, inr, type Calc } from "@/lib/calc";

const defaults = (c: Calc) => Object.fromEntries(c.fields.map((f) => [f.k, f.def]));
const buzz = (n: number) => { try { navigator.vibrate?.(n); } catch {} };

function Tween({ value }: { value: number }) {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) { from.current = value; setShown(value); return; }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3);
      const v = a + (value - a) * e;
      from.current = v; setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{inr(shown)}</>;
}

export default function Calculator() {
  const [ci, setCi] = useState(0);
  const [vals, setVals] = useState<Record<string, number>>(() => defaults(CALCS[0]));
  const c = CALCS[ci];

  useEffect(() => {
    const g = new URLSearchParams(location.search).get("g");
    const k = CALCS.findIndex((x) => x.id === g);
    if (k > 0) { setCi(k); setVals(defaults(CALCS[k])); }
  }, []);

  const pick = (i: number) => {
    buzz(10); setCi(i); setVals(defaults(CALCS[i]));
    history.replaceState(null, "", "?g=" + CALCS[i].id);
  };

  const res = useMemo(() => c.calc(vals), [c, vals]);

  const chart = useMemo(() => {
    const [m, r, y] = res.plot;
    const W = 320, H = 120, P = 6;
    const pts: number[] = [], inv: number[] = [];
    let max = 0;
    for (let k = 0; k <= y; k++) { const v = fv(m, r, k); pts.push(v); inv.push(m * 12 * k); max = Math.max(max, v); }
    const X = (k: number) => P + (k / y) * (W - 2 * P);
    const Y = (v: number) => H - P - (v / (max || 1)) * (H - 2 * P - 6);
    const line = (a: number[]) => a.map((v, k) => (k ? "L" : "M") + X(k).toFixed(1) + "," + Y(v).toFixed(1)).join("");
    return { area: line(pts) + `L${X(y)},${H}L${X(0)},${H}Z`, line: line(pts), inv: line(inv), cx: X(y), cy: Y(pts[y]) };
  }, [res]);

  return (
    <div>
      <div className="tabs" role="tablist">
        {CALCS.map((x, i) => (
          <button key={x.id} className="tab" role="tab" aria-selected={i === ci} onClick={() => pick(i)}>{x.name}</button>
        ))}
      </div>

      {c.fields.map((f) => {
        const v = vals[f.k];
        const p = ((v - f.step) / (f.max - f.step)) * 100;
        return (
          <div className="fld" key={c.id + f.k}>
            <label htmlFor={"f_" + f.k}>{f.label}<b>{f.fmt(v)}</b></label>
            <input
              id={"f_" + f.k} type="range" min={f.step} max={f.max} step={f.step} value={v}
              style={{ "--p": p + "%" } as CSSProperties}
              onChange={(e) => { buzz(4); setVals((s) => ({ ...s, [f.k]: +e.target.value })); }}
            />
          </div>
        );
      })}

      <div className="leg">
        <span><i style={{ background: "var(--brand)" }} />Estimated value</span>
        <span><i style={{ background: "#9aa3b0" }} />Amount invested</span>
      </div>
      <svg id="chart" viewBox="0 0 320 120" role="img" aria-label="Growth chart">
        <defs>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f78bf" stopOpacity=".3" />
            <stop offset="1" stopColor="#2f78bf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="i" d={chart.inv} />
        <path className="a" d={chart.area} />
        <path className="l" d={chart.line} />
        <circle className="dot" cx={chart.cx} cy={chart.cy} r="4.5" />
      </svg>

      <div className="out">
        {res.rows.map(([l, v, big]) => (
          <div key={c.id + l} className={big ? "big" : ""}>
            <small>{l}</small>
            <strong><Tween value={v} /></strong>
          </div>
        ))}
      </div>
      <p className="note">Illustrative estimate only. Returns are not guaranteed and actual results will vary.</p>
    </div>
  );
}
