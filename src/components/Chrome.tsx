"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CONTACT, FORMS, PAGES, PRODUCTS, SERVICES, href } from "@/lib/site";
import { CALCS } from "@/lib/calc";

type Cmd = { group: string; title: string; key?: string; run: () => void };

/** Global behaviour: scroll progress, reveal, spotlight, command palette, shortcuts, mobile menu. */
export default function Chrome() {
  const router = useRouter();
  const pathname = usePathname();
  const [palOpen, setPalOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const prog = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const ext = (u: string) => () => window.open(u, "_blank", "noopener");
  const go = useCallback((u: string) => () => router.push(u), [router]);

  const cmds: Cmd[] = useMemo(() => [
    { group: "Actions", title: "Request a call", key: "R", run: go("/contact") },
    { group: "Actions", title: "WhatsApp", key: "W", run: ext(CONTACT.wa) },
    { group: "Actions", title: "Call " + CONTACT.phone, run: () => { location.href = CONTACT.tel; } },
    { group: "Actions", title: "Client login", key: "L", run: ext(CONTACT.login) },
    ...PAGES.map((p) => ({ group: p.group, title: p.title, key: p.key, run: go(p.url) })),
    ...PRODUCTS.map((p, i) => ({ group: "Products", title: p.title, key: String(i + 1), run: go(href(p)) })),
    ...SERVICES.map((s) => ({ group: "Services", title: s.title, run: go(href(s)) })),
    ...CALCS.map((c) => ({ group: "Calculators", title: c.name + " calculator", run: go("/calculators?g=" + c.id) })),
    ...FORMS.map(([n, u]) => ({ group: "Forms", title: n, run: ext(u) })),
  ], [go]);

  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    return cmds.filter((c) => !s || (c.title + " " + c.group).toLowerCase().includes(s));
  }, [cmds, q]);

  const openPal = () => { setQ(""); setSel(0); setPalOpen(true); };
  const run = (i: number) => { const c = hits[i]; if (c) { setPalOpen(false); c.run(); } };

  /* scroll progress + header shadow */
  useEffect(() => {
    const on = () => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight || 1;
      if (prog.current) prog.current.style.transform = `scaleX(${Math.min(1, h.scrollTop / max)})`;
      document.querySelector("header.top")?.classList.toggle("sc", h.scrollTop > 8);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [pathname]);

  /* reveal on scroll (re-scan on every route change) */
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  /* spotlight + haptics */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const move = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.(".tile") as HTMLElement | null;
      if (t) { const r = t.getBoundingClientRect(); t.style.setProperty("--mx", e.clientX - r.left + "px"); t.style.setProperty("--my", e.clientY - r.top + "px"); }
      const h = document.querySelector(".hero") as HTMLElement | null;
      if (h && !reduce) {
        const r = h.getBoundingClientRect();
        if (e.clientY >= r.top && e.clientY <= r.bottom) { h.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%"); h.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%"); }
      }
    };
    const click = (e: MouseEvent) => {
      if ((e.target as Element).closest(".btn,.tile,.mbar a,.mbar button,.pi,.rl,.idx a")) { try { navigator.vibrate?.(10); } catch {} }
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("click", click);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("click", click); };
  }, []);

  /* open triggers in header / bottom bar */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("[data-pal]")) openPal();
      else if (t.closest("[data-menu]")) setMenuOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  /* close overlays on navigation */
  useEffect(() => { setMenuOpen(false); setPalOpen(false); }, [pathname]);
  useEffect(() => { if (palOpen) input.current?.focus(); }, [palOpen]);

  /* keyboard shortcuts */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName ?? "");
      const typing = /INPUT|SELECT|TEXTAREA/.test(tag);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palOpen ? setPalOpen(false) : openPal(); return; }
      if (palOpen) {
        if (e.key === "Escape") setPalOpen(false);
        else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
        else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
        else if (e.key === "Enter") { e.preventDefault(); run(sel); }
        return;
      }
      if (e.key === "Escape") { setHelpOpen(false); setMenuOpen(false); return; }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "/") { e.preventDefault(); openPal(); }
      else if (k === "?") setHelpOpen((h) => !h);
      else if (/^[1-8]$/.test(k)) router.push(href(PRODUCTS[+k - 1]));
      else if (k === "c") router.push("/calculators");
      else if (k === "r") router.push("/contact");
      else if (k === "h") router.push("/");
      else if (k === "w") window.open(CONTACT.wa, "_blank", "noopener");
      else if (k === "l") window.open(CONTACT.login, "_blank", "noopener");
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  let last = "";
  return (
    <>
      <div id="prog" ref={prog} />

      {/* mobile bottom bar */}
      <div className="mbar">
        <Link className="p" href="/contact">Request call</Link>
        <a href={CONTACT.wa} target="_blank" rel="noopener">WhatsApp</a>
        <button data-menu>Menu</button>
      </div>

      {/* command palette */}
      <div className={"ov" + (palOpen ? " on" : "")} id="pal" onClick={(e) => { if (e.target === e.currentTarget) setPalOpen(false); }}>
        <div className="pbox" role="dialog" aria-modal="true" aria-label="Quick search">
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} placeholder="Search pages, products, forms, calculators…" autoComplete="off" />
          <div className="plist" role="listbox">
            {hits.length === 0 && <div className="pi">No matches</div>}
            {hits.map((c, i) => {
              const head = c.group !== last ? <h4 key={"h" + c.group + i}>{c.group}</h4> : null;
              last = c.group;
              return (
                <div key={c.group + c.title}>
                  {head}
                  <div className="pi" role="option" aria-selected={i === sel} onClick={() => run(i)} onMouseMove={() => setSel(i)}>
                    {c.title}{c.key && <kbd>{c.key}</kbd>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pf"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>
        </div>
      </div>

      {/* shortcuts help */}
      <div className={"ov" + (helpOpen ? " on" : "")} id="help" onClick={(e) => { if (e.target === e.currentTarget) setHelpOpen(false); }}>
        <div className="pbox">
          <h2 style={{ fontSize: 22 }}>Keyboard shortcuts</h2>
          <dl>
            <dt><kbd>⌘</kbd>/<kbd>Ctrl</kbd> <kbd>K</kbd> or <kbd>/</kbd></dt><dd>Quick search</dd>
            <dt><kbd>1</kbd>–<kbd>8</kbd></dt><dd>Open a product page</dd>
            <dt><kbd>C</kbd></dt><dd>Calculators</dd>
            <dt><kbd>R</kbd></dt><dd>Request a call</dd>
            <dt><kbd>H</kbd></dt><dd>Home</dd>
            <dt><kbd>W</kbd></dt><dd>WhatsApp</dd>
            <dt><kbd>L</kbd></dt><dd>Client login</dd>
            <dt><kbd>?</kbd></dt><dd>This list</dd>
          </dl>
        </div>
      </div>

      {/* mobile menu sheet */}
      <div className={"ov" + (menuOpen ? " on" : "")} id="sheet" onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false); }}>
        <div className="pn">
          <div className="top2"><b>Menu</b><button className="btn sm" onClick={() => setMenuOpen(false)}>Close</button></div>
          <button className="btn" style={{ width: "100%", marginTop: 16 }} onClick={() => { setMenuOpen(false); openPal(); }}>Quick search</button>
          <h4>Pages</h4>
          {PAGES.map((p) => <Link key={p.url} href={p.url}>{p.title}</Link>)}
          <h4>Products</h4>
          {PRODUCTS.map((p) => <Link key={p.slug} href={href(p)}>{p.title}</Link>)}
          <h4>Services</h4>
          {SERVICES.map((s) => <Link key={s.slug} href={href(s)}>{s.title}</Link>)}
          <h4>Forms</h4>
          {FORMS.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}
        </div>
      </div>
    </>
  );
}

