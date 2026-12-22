"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Eased wheel scrolling for mouse and trackpad. Touch keeps native momentum; reduced motion keeps normal scrolling. */
export default function SmoothScroll() {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const inst = new Lenis({ autoRaf: true, lerp: 0.12, allowNestedScroll: true, prevent: (n) => n.matches(".ov, .pbox, .plist, .drop") });
    lenis.current = inst;
    return () => { inst.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => lenis.current?.resize(), [pathname]);
  return null;
}
