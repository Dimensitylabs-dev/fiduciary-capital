"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, LogIn, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./Icon";
import { products, services } from "@/lib/content";
import { site } from "@/lib/site";

type NavItem = { label: string; href: string; children?: { label: string; href: string; text?: string; icon?: Parameters<typeof Icon>[0]["name"] }[] };

const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About us", href: "/about", text: "Our story, founder and approach", icon: "compass" },
      { label: "Achievements & gallery", href: "/achievements", text: "Milestones and moments", icon: "sparkles" },
      { label: "Testimonials", href: "/testimonials", text: "What our investors say", icon: "book" },
    ],
  },
  {
    label: "Services",
    href: "/services/portfolio-guidance",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, text: s.short, icon: s.icon })),
  },
  {
    label: "Products",
    href: "/products/mutual-funds",
    children: products.map((p) => ({ label: p.title, href: `/products/${p.slug}`, text: p.short, icon: p.icon })),
  },
  { label: "Calculators", href: "/calculators" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !mobile);
  });

  useEffect(() => {
    setMobile(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith("/" + item.href.split("/")[1]);

  return (
    <>
      {/* Top info bar */}
      <div className="hidden bg-brand-950 text-[0.78rem] text-white/75 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="truncate">{site.registrations.line} · {site.registrations.arn}</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-peacock-300">{site.email}</a>
            <a href={site.phoneHref} className="transition-colors hover:text-peacock-300">{site.phone}</a>
          </div>
        </div>
      </div>

      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 px-3 pt-3 md:px-5"
      >
        <div
          className={`container-x flex h-[68px] items-center justify-between rounded-2xl transition-all duration-500 ${
            scrolled ? "glass shadow-[0_12px_40px_-20px_rgba(6,26,44,0.35)]" : "border border-transparent"
          }`}
        >
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpen(null)}>
            {nav.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.children ? item.label : null)}>
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${
                    isActive(item) ? "text-brand-600 dark:text-peacock-300" : "text-[var(--ink)]/80 hover:text-brand-600 dark:hover:text-peacock-300"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className={`size-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />}
                  {isActive(item) && (
                    <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-peacock-400" />
                  )}
                </Link>
                <AnimatePresence>
                  {item.children && open === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${item.children.length > 4 ? "w-[640px]" : "w-[340px]"}`}
                    >
                      <div className={`glass grid gap-1 rounded-2xl p-2.5 shadow-2xl ${item.children.length > 4 ? "grid-cols-2" : ""}`}>
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className="group/item flex gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50 dark:hover:bg-white/5"
                          >
                            {c.icon && (
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-peacock-400 text-white shadow-md transition-transform duration-300 group-hover/item:scale-110 group-hover/item:rotate-6">
                                <Icon name={c.icon} className="size-[18px]" />
                              </span>
                            )}
                            <span>
                              <span className="block text-sm font-semibold">{c.label}</span>
                              {c.text && <span className="text-muted mt-0.5 line-clamp-2 block text-xs leading-snug">{c.text}</span>}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.clientLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(11,127,196,0.8)] transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <LogIn className="size-4" /> Client login
            </a>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-line bg-[var(--surface)] lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-brand-950/50 backdrop-blur-sm" onClick={() => setMobile(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="bg-page absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-line">
                  <X className="size-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {nav.map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold"
                        >
                          {item.label}
                          <ChevronDown className={`size-5 transition-transform ${mobileGroup === item.label ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {mobileGroup === item.label && (
                            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              <div className="ml-3 flex flex-col border-l border-line pl-3">
                                {item.children.map((c) => (
                                  <Link key={c.href} href={c.href} className="text-muted py-2 text-[0.95rem] hover:text-brand-500">
                                    {c.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} className={`block rounded-xl px-3 py-3 text-lg font-semibold ${isActive(item) ? "text-brand-500" : ""}`}>
                        {item.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pt-8">
                <a href={site.clientLogin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 font-semibold text-white">
                  <LogIn className="size-4" /> Client login
                </a>
                <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-line py-3.5 font-semibold">
                  <Phone className="size-4" /> {site.phone}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
