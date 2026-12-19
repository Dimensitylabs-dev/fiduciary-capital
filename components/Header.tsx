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
      { label: "About us", href: "/about", text: "Founder, story and approach", icon: "compass" },
      { label: "Image gallery", href: "/gallery", text: "Programmes, seminars and meetings", icon: "sparkles" },
      { label: "Achievements", href: "/achievements", text: "Registrations and milestones", icon: "book" },
      { label: "Testimonials", href: "/testimonials", text: "What investors say", icon: "target" },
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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 18));

  useEffect(() => {
    setMobile(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    const root = "/" + item.href.split("/")[1];
    return pathname === item.href || pathname.startsWith(root + "/") || pathname === root;
  };

  return (
    <>
      <div className="hidden border-b border-white/10 bg-[#05090d] text-[0.75rem] text-white/70 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="truncate">{site.registrations.line} · {site.registrations.arn}</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-saffron-300">{site.email}</a>
            <a href={site.phoneHref} className="transition-colors hover:text-saffron-300">{site.phone}</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b border-white/10 bg-[#05090d] text-white transition-shadow duration-300 ${scrolled ? "shadow-[0_12px_40px_-24px_rgba(0,0,0,0.8)]" : ""}`}>
        <div className="container-x flex h-[74px] items-center justify-between">
          <Logo light />

          <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpen(null)}>
            {nav.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.children ? item.label : null)}>
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 px-3 py-2 text-[0.9rem] font-medium transition-colors ${
                    isActive(item) ? "text-brand-300" : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className={`size-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />}
                  {isActive(item) && <motion.span layoutId="nav-line" className="absolute inset-x-3 -bottom-1 h-[2px] rounded-full bg-brand-400" />}
                </Link>
                <AnimatePresence>
                  {item.children && open === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.22 }}
                      className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${item.children.length > 4 ? "w-[640px]" : "w-[340px]"}`}
                    >
                      <div className={`grid gap-1 border border-white/10 bg-[#0b141c] p-2.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] ${item.children.length > 4 ? "grid-cols-2" : ""}`}>
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="group/item flex gap-3 p-3 transition-colors hover:bg-white/5">
                            {c.icon && (
                              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                                <Icon name={c.icon} className="size-[18px]" />
                              </span>
                            )}
                            <span>
                              <span className="block text-sm font-semibold text-white">{c.label}</span>
                              {c.text && <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-white/55">{c.text}</span>}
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
            <ThemeToggle onDark />
            <a
              href={site.clientLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400 sm:flex"
            >
              <LogIn className="size-4" /> Client login
            </a>
            <button type="button" onClick={() => setMobile(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full border border-white/20 lg:hidden">
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="absolute inset-0 flex h-full w-full flex-col overflow-y-auto bg-[#05090d] p-5 text-white"
            >
              <div className="flex items-center justify-between">
                <Logo light />
                <button type="button" onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-white/20">
                  <X className="size-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {nav.map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.08 }}>
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}
                          className="flex w-full items-center justify-between px-2 py-3 text-lg font-semibold"
                        >
                          {item.label}
                          <ChevronDown className={`size-5 transition-transform ${mobileGroup === item.label ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {mobileGroup === item.label && (
                            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              <div className="ml-2 flex flex-col border-l border-white/10 pl-3">
                                {item.children.map((c) => (
                                  <Link key={c.href} href={c.href} className="py-2 text-[0.95rem] text-white/60 hover:text-brand-300">
                                    {c.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} className={`block px-2 py-3 text-lg font-semibold ${isActive(item) ? "text-brand-300" : ""}`}>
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
                <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 font-semibold">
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
