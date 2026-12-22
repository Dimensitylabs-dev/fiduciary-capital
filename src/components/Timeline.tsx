"use client";
import { useEffect, useRef } from "react";

export default function Timeline({ steps }: { steps: { t: string; d: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      el.style.setProperty("--h", Math.max(0, Math.min(r.height, vh * 0.6 - r.top)) + "px");
      el.querySelectorAll(".st").forEach((s) => s.classList.toggle("on", s.getBoundingClientRect().top < vh * 0.6));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div className="tl" ref={ref}>
      <div className="fill" />
      {steps.map((s, i) => (
        <div className="st" data-n={"0" + (i + 1)} key={s.t}>
          <h3>{s.t}</h3><p>{s.d}</p>
        </div>
      ))}
    </div>
  );
}
