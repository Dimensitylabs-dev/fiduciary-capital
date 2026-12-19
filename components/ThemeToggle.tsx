"use client";

import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid size-10 place-items-center overflow-hidden rounded-full border transition-colors hover:border-brand-400 ${
        onDark ? "border-white/20 text-white" : "border-line text-[var(--ink)]"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {dark ? <Moon className={`size-[18px] ${onDark ? "text-brand-300" : "text-brand-300"}`} /> : <Sun className={`size-[18px] ${onDark ? "text-white" : "text-brand-600"}`} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
