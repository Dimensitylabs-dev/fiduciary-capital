import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost" | "ghostOnDark" | "light" | "warm";

const styles: Record<Variant, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-400",
  warm: "bg-saffron-400 text-[#041016] hover:bg-saffron-300",
  ghost: "border border-[var(--ink)]/15 bg-transparent text-[var(--ink)] hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-300",
  ghostOnDark: "border border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10",
  light: "bg-white text-brand-800 hover:bg-brand-50",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const cls = `group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
