"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { ButtonLink } from "../ui/Button";
import { Logo } from "./Logo";
import { nav } from "./nav";
import { ThemeToggle } from "./ThemeToggle";

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenu(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobile(false);
      }
    };
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    };
    addEventListener("keydown", key);
    addEventListener("pointerdown", outside);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", outside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const open = (label: string | null) => {
    clearTimeout(closing.current);
    setMenu(label);
  };
  const closeSoon = () => {
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setMenu(null), 160);
  };
  const isActive = (href: string, children?: { href: string }[]) => pathname === href || pathname.startsWith(`${href}/`) || !!children?.some((c) => pathname === c.href);
  const panel = nav.find((n) => n.label === menu)?.children;

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-(--header) backdrop-blur-[18px] backdrop-saturate-150">
      <div className="progress-line absolute inset-x-0 -bottom-px h-[3px] bg-[linear-gradient(90deg,var(--g1),var(--g2))]" aria-hidden />
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block" onMouseLeave={closeSoon}>
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => open(item.children ? item.label : null)}
              >
                <span className="relative flex h-11 items-center">
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`line-link ${isActive(item.href, item.children) ? "text-brand" : ""}`}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <button type="button" aria-label={`Show ${item.label.toLowerCase()} menu`} aria-expanded={menu === item.label} onClick={() => open(menu === item.label ? null : item.label)} className="py-3 pr-1 pl-1 text-muted hover:text-ink">
                      <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${menu === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <a href={site.clientLogin} target="_blank" rel="noopener noreferrer" className="line-link mx-2 hidden xl:block">Client login</a>
          <ButtonLink href="/plan" className="!hidden !min-h-[46px] !px-5.5 text-base sm:!inline-flex">Plan a goal</ButtonLink>
          <button type="button" onClick={() => setMobile(!mobile)} aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? "Close menu" : "Open menu"} className="icon-btn xl:hidden">
            {mobile ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {panel && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease }}
            onMouseEnter={() => clearTimeout(closing.current)}
            onMouseLeave={closeSoon}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-raised shadow-lift xl:block"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul key={menu} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className={`wrap grid gap-x-6 gap-y-1 py-7 ${panel.length === 6 ? "grid-cols-3" : "grid-cols-4"}`}>
                {panel.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="block h-full rounded-2xl px-4 py-3.5 transition-colors hover:bg-mint">
                      <span className="font-medium">{c.label}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted">{c.text}</span>
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobile && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.4, ease }} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-page xl:hidden">
            <div className="wrap pt-4 pb-32">
              {nav.map((item) =>
                item.children ? (
                  <details key={item.label} name="mobile-nav" className="group border-b border-line">
                    <summary className="flex list-none items-center justify-between py-4 text-2xl font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown aria-hidden className="size-5 text-muted transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-4">
                      {item.href !== item.children[0].href && <li><Link href={item.href} className="block py-2.5 font-medium text-brand">All {item.label.toLowerCase()}</Link></li>}
                      {item.children.map((c) => <li key={c.href}><Link href={c.href} className="block py-2.5 text-muted">{c.label}</Link></li>)}
                    </ul>
                  </details>
                ) : (
                  <Link key={item.label} href={item.href} className="block border-b border-line py-4 text-2xl font-medium tracking-tight">{item.label}</Link>
                ),
              )}
              <ButtonLink href={site.clientLogin} variant="quiet" className="mt-8 w-full">Client login</ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
