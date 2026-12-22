"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/site";

/* Floating liquid-glass dock: search, call, WhatsApp and a scroll-progress back-to-top ring. */
export default function Dock() {
  const [shown, setShown] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(1 - p));
      setShown(window.scrollY > 480);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return (
    <div className={"glass-dock" + (shown ? " is-shown" : "")} role="toolbar" aria-label="Quick actions">
      <button className="dock-btn dock-search" data-pal aria-label="Quick search">Search <kbd>⌘K</kbd></button>
      <a className="dock-btn" href={CONTACT.tel}>Call</a>
      <a className="dock-btn" href={CONTACT.wa} target="_blank" rel="noopener">WhatsApp</a>
      <button className="dock-btn dock-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 44 44" aria-hidden="true"><circle className="track" cx="22" cy="22" r="19" /><circle ref={ring} className="fill" cx="22" cy="22" r="19" pathLength={1} /><path d="M22 28V16M16 21l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
