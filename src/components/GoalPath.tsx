"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const UP = new Set(["education", "retirement"]);
const STOPS = [
  { t: 0.04, id: "sip", title: "Start a SIP", d: "A small monthly amount, started early." },
  { t: 0.34, id: "education", title: "Child's education", d: "A target amount for a fixed year." },
  { t: 0.64, id: "home", title: "A home of your own", d: "A down payment, planned over the years." },
  { t: 0.96, id: "retirement", title: "Retire on your terms", d: "A corpus built long before you need it." },
];
const D = "M30 330C220 330 250 200 410 215S650 335 790 235 990 70 1170 60";

/* A winding route that draws itself as you scroll; each stop links to its calculator. */
export default function GoalPath() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = path.current; if (!el) return;
    const len = el.getTotalLength();
    setPts(STOPS.map((s) => { const q = el.getPointAtLength(len * s.t); return { x: q.x, y: q.y }; }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setP(1); return; }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const b = box.current!.getBoundingClientRect();
      const v = (window.innerHeight * 0.85 - b.top) / (b.height * 0.9);
      setP(Math.max(0, Math.min(1, v)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="gp" ref={box}>
      <div className="gp-map">
        <svg viewBox="0 0 1200 400" aria-hidden="true">
          <path d={D} className="gp-base" />
          <path ref={path} d={D} className="gp-line" pathLength={1} style={{ strokeDashoffset: 1 - p }} />
        </svg>
        {pts.map((q, i) => (
          <Link key={STOPS[i].id} href={`/calculators?g=${STOPS[i].id}`} className={"gp-stop" + (UP.has(STOPS[i].id) ? " up" : "") + (p >= STOPS[i].t ? " on" : "")}
            style={{ left: `${(q.x / 1200) * 100}%`, top: `${(q.y / 400) * 100}%` }} data-cursor="Plan it">
            <i />
            <b>{STOPS[i].title}</b>
            <span>{STOPS[i].d}</span>
          </Link>
        ))}
      </div>
      <ol className="gp-list">
        {STOPS.map((s) => (<li key={s.id}><Link href={`/calculators?g=${s.id}`}><b>{s.title}</b><span>{s.d}</span></Link></li>))}
      </ol>
    </div>
  );
}
