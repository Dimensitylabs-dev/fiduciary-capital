"use client";
import { useRef } from "react";
import { useDrift } from "@/hooks/useDrift";

const CHIPS: [string, string][] = [
  ["Funds", "Mutual Funds"], ["Plans", "SIP"], ["Plans", "SWP"], ["Plans", "STP"], ["Portfolio", "PMS"],
  ["Alternative", "AIF"], ["Specialised", "SIF"], ["Income", "Bonds"], ["Deposits", "Fixed Deposit"],
  ["Themes", "Smallcase"], ["Cover", "Insurance"], ["Equity", "Direct Equity"],
];

/* Product names as a band of glass chips. Drifts on its own; drag or scroll it to move it by hand. */
export default function Ticker() {
  const track = useRef<HTMLDivElement>(null);
  useDrift(track, 0.06);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {CHIPS.map(([c, t]) => (<li key={t + c}><span>{c}</span><strong>{t}</strong></li>))}
    </ul>
  );
  return (
    <section className="ticker" aria-label="What we offer">
      <div className="ticker-track" ref={track} data-cursor="Drag">{row(false)}{row(true)}</div>
    </section>
  );
}
