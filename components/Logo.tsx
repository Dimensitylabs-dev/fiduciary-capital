import Image from "next/image";
import Link from "next/link";

export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`} style={{ width: size, height: size }}>
      <Image src="/images/logo-mark.png" alt="" width={size} height={size} className="block dark:hidden" preload />
      <Image src="/images/logo-mark-dark.png" alt="" width={size} height={size} className="hidden dark:block" preload />
    </span>
  );
}

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" aria-label="Fiduciary Capital home" className={`group flex items-center gap-3 ${className}`}>
      <LogoMark size={40} className="transition-transform duration-700 group-hover:rotate-[108deg]" />
      <span className="flex flex-col leading-none">
        <span className={`display text-[1.35rem] ${light ? "text-white" : "text-brand-600 dark:text-brand-300"}`}>Fiduciary</span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.42em] ${light ? "text-white/70" : "text-slate-ink dark:text-white/60"}`}>
          CAPITAL
        </span>
      </span>
    </Link>
  );
}
