"use client";
import { useEffect, useRef } from "react";

/* Hero scenery: a sun that climbs as you scroll, and hills that drift with the pointer. Pure SVG, no images. */
export default function Dawn() {
  const root = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = root.current; if (!svg) return;
    const layers = [...svg.querySelectorAll<SVGGElement>("[data-d]")];
    let px = 0, raf = 0;
    const paint = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 700);
      layers.forEach((l) => { const d = parseFloat(l.dataset.d || "0"); l.style.transform = `translate3d(${px * d * 26}px,${d < 0 ? -y * d * 0.3 : 0}px,0)`; });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const move = (e: PointerEvent) => { px = e.clientX / window.innerWidth - 0.5; ask(); };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    paint();
    return () => { window.removeEventListener("scroll", ask); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <svg ref={root} className="dawn" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="stars" fill="#fff">
        {[[120,70,1.6],[260,150,1.2],[420,60,1.4],[610,120,1],[760,48,1.6],[880,140,1.2],[1190,90,1.4],[1330,160,1],[1380,60,1.6],[70,220,1]].map(([x,y,r],i)=>(<circle key={i} cx={x} cy={y} r={r} style={{ animationDelay: `${i * 0.45}s` }} />))}
      </g>
      <g data-d="-0.9">
        <circle cx="1040" cy="400" r="190" fill="#c3ecd4" opacity=".14" />
        <circle cx="1040" cy="400" r="130" fill="#c3ecd4" opacity=".22" />
        <circle cx="1040" cy="400" r="88" fill="#dcf4e6" />
      </g>
      <g data-d="0.35"><path d="M0 470C180 400 330 440 520 410S860 380 1040 430 1320 400 1440 440V640H0Z" fill="#3d9a6a" opacity=".75" /></g>
      <g data-d="0.7"><path d="M0 535C220 470 380 530 600 495S980 460 1180 515 1380 500 1440 512V640H0Z" fill="#0f3d2e" /></g>
      <g data-d="1.1"><path d="M0 598C260 556 420 600 680 578S1100 556 1300 588 1420 590 1440 586V640H0Z" fill="#f0e6d3" /></g>
    </svg>
  );
}
