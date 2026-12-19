"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { inr } from "@/lib/finance";

/** A rupee figure that counts to its new value when it changes. */
export function Amount({ value, compact = true, className = "" }: { value: number; compact?: boolean; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const first = useRef(inr(value, compact));
  const reduced = useReducedMotion();

  useEffect(() => {
    const write = (n: number) => {
      shown.current = n;
      if (el.current) el.current.textContent = inr(n, compact);
    };
    if (reduced || shown.current === value) return write(value);
    const run = animate(shown.current, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1], onUpdate: write, onComplete: () => write(value) });
    return () => run.stop();
  }, [value, compact, reduced]);

  return <span ref={el} className={`figure ${className}`}>{first.current}</span>;
}
