"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

/** Card with a soft light that follows the cursor and a subtle 3D tilt. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group surface relative overflow-hidden rounded-3xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-brand-300/60 hover:shadow-[0_30px_60px_-30px_rgba(11,127,196,0.45)] dark:hover:border-peacock-400/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), var(--glow), transparent 60%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
