"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { PRODUCTS, SERVICES, href } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const emb = useRef<HTMLImageElement>(null);
  const spin = () => {
    const e = emb.current;
    if (!e) return;
    e.classList.remove("once"); void e.offsetWidth; e.classList.add("once");
    e.addEventListener("animationend", () => e.classList.remove("once"), { once: true });
  };
  const cur = (p: string) => (path === p || path.startsWith(p + "/") ? "cur" : "");

  return (
    <header className="top">
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="Fiduciary Capital, home" onClick={spin}>
          <Image ref={emb} className="emb" src="/emblem.jpg" alt="" width={44} height={44} priority />
          <Image className="wmi" src="/wordmark.jpg" alt="Fiduciary Capital" width={129} height={34} priority />
        </Link>

        <nav className="main" aria-label="Primary">
          <div>
            <Link href="/#products" className={cur("/products")}>Products</Link>
            <div className="drop">
              {PRODUCTS.map((p) => (
                <Link key={p.slug} href={href(p)}><b>{p.title}</b><small>{p.short}</small></Link>
              ))}
            </div>
          </div>
          <div>
            <Link href="/#services" className={cur("/services")}>Services</Link>
            <div className="drop">
              {SERVICES.map((s) => (
                <Link key={s.slug} href={href(s)}><b>{s.title}</b><small>{s.short}</small></Link>
              ))}
            </div>
          </div>
          <Link href="/calculators" className={cur("/calculators")}>Calculators</Link>
          <Link href="/about" className={cur("/about")}>About</Link>
          <Link href="/contact" className={cur("/contact")}>Contact</Link>
        </nav>

        <span className="sp" />
        <button className="btn search" data-pal aria-label="Open quick search">Quick search <span><kbd>⌘</kbd> <kbd>K</kbd></span></button>
        <Link className="btn p hide-s" href="/contact">Request a call</Link>
        <button className="btn menu sm" data-menu aria-label="Open menu">Menu</button>
      </div>
    </header>
  );
}
