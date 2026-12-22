"use client";
import { useEffect } from "react";

/* Pointer micro effects, delegated so they survive client navigation: rounded arrow cursor with labels,
   magnetic buttons, gentle card tilt, a glass highlight that follows the pointer, and a ripple on press. */
const GLOW = ".calc, .cc, .rl, .cards li, .st, .facts, .tile, .forms, .band, .ticker li, .glass-dock, .pbox";
const TILT = ".calc, .cc, .rl";
const MAGNET = ".btn.p, .dock-btn, .mbar .p";
const HOT = 'a[href], button:not(:disabled), [role="button"], summary, label, select, input[type="range"], input[type="checkbox"], input[type="submit"]';
const TYPING = 'input:not([type="checkbox"],[type="radio"],[type="submit"],[type="button"],[type="range"]), textarea, [contenteditable="true"]';

export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (reduced) return;
    const root = document.documentElement;
    const cur = document.querySelector<HTMLElement>(".cursor-arrow");
    const tag = cur?.querySelector<HTMLElement>(".cursor-tag") ?? null;
    const m = { x: -100, y: -100 }, p = { x: -100, y: -100 };
    let magnet: HTMLElement | null = null, tilt: HTMLElement | null = null, raf = 0, glowRaf = 0, last = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      m.x = e.clientX; m.y = e.clientY;
      const t = e.target as Element | null;
      const mg = t?.closest<HTMLElement>(MAGNET) ?? null;
      if (magnet && magnet !== mg) magnet.style.transform = "";
      magnet = mg;
      if (mg) { const b = mg.getBoundingClientRect(); mg.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.12}px,${(e.clientY - b.top - b.height / 2) * 0.16}px)`; }
      const tl = t?.closest<HTMLElement>(TILT) ?? null;
      if (tilt && tilt !== tl) { tilt.style.setProperty("--tx", "0deg"); tilt.style.setProperty("--ty", "0deg"); }
      tilt = tl;
      if (tl) { const b = tl.getBoundingClientRect(); tl.style.setProperty("--tx", (-((e.clientY - b.top) / b.height - 0.5) * 3).toFixed(2) + "deg"); tl.style.setProperty("--ty", (((e.clientX - b.left) / b.width - 0.5) * 3).toFixed(2) + "deg"); }
      const g = t?.closest<HTMLElement>(GLOW);
      if (g) { cancelAnimationFrame(glowRaf); glowRaf = requestAnimationFrame(() => { const b = g.getBoundingClientRect(); g.style.setProperty("--sx", m.x - b.left + "px"); g.style.setProperty("--sy", m.y - b.top + "px"); }); }
      if (cur && fine) {
        const label = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
        const typing = !!t?.closest(TYPING);
        cur.classList.toggle("is-text", typing);
        cur.classList.toggle("is-hover", !!t?.closest(HOT) && !typing);
        if (tag && tag.textContent !== label) tag.textContent = label;
        cur.classList.toggle("has-tag", !!label);
        root.classList.add("has-cursor"); root.classList.remove("cursor-out");
      }
    };
    const down = () => cur?.classList.add("is-down");
    const up = () => cur?.classList.remove("is-down");
    const leave = () => root.classList.add("cursor-out");
    const scroll = () => { cur?.classList.remove("is-hover", "has-tag"); };

    if (cur && fine) {
      const follow = (time = 0) => {
        const step = last ? Math.min((time - last) / 16.67, 3) : 1; last = time;
        const k = 1 - Math.pow(1 - 0.34, step);
        p.x += (m.x - p.x) * k; p.y += (m.y - p.y) * k;
        cur.style.transform = `translate(${p.x}px,${p.y}px)`;
        raf = requestAnimationFrame(follow);
      };
      follow();
    }
    const ripple = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".btn, .tab, .dock-btn, .mbar a, .mbar button");
      if (!el) return;
      const b = el.getBoundingClientRect(); const d = document.createElement("span");
      d.className = "ripple"; d.setAttribute("aria-hidden", "true");
      d.style.left = e.clientX - b.left + "px"; d.style.top = e.clientY - b.top + "px";
      el.appendChild(d); window.setTimeout(() => d.remove(), 950);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerdown", ripple, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerdown", ripple); window.removeEventListener("pointerup", up);
      window.removeEventListener("scroll", scroll); root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf); cancelAnimationFrame(glowRaf); root.classList.remove("has-cursor");
    };
  }, []);
  return (
    <div className="cursor-arrow" aria-hidden="true">
      <svg viewBox="0 0 22 22"><path d="M4 3.2v13.1c0 1.3 1.4 1.8 2.3.9l2.7-2.8 2.3 4.4c.4.8 1.3 1 2 .6l.8-.4c.8-.4 1-1.3.6-2.1l-2.2-4.3 3.9-.2c1.3-.1 1.8-1.5.8-2.3L6 2.4C5.1 1.7 4 2.1 4 3.2Z" /></svg>
      <span className="cursor-tag" />
    </div>
  );
}
