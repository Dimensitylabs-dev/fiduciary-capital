"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { productGroups, products } from "@/lib/content";
import { Icon } from "../ui/Icon";

const span: Record<string, string> = { "mutual-funds": "sm:col-span-2 lg:row-span-2", sif: "sm:col-span-2" };

/** Filter by intent: matching products stay lit and the rest step back, so nothing jumps around. */
export function ProductExplorer({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  const [group, setGroup] = useState<string>("all");
  const options = [{ id: "all", label: "Show all" }, ...productGroups];
  const slugs: readonly string[] | undefined = productGroups.find((g) => g.id === group)?.slugs;

  return (
    <div>
      <fieldset className="reveal-2">
        <legend className="sr-only">Highlight products by what you want to do</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o.id} className={`pill border ${group === o.id ? "border-transparent text-white" : "border-line bg-raised"}`}>
              <input type="radio" name="product-group" className="sr-only" checked={group === o.id} onChange={() => setGroup(o.id)} />
              {group === o.id && <motion.span layoutId="product-filter" className="absolute -inset-px bg-brand-fill" style={{ borderRadius: 99 }} transition={{ type: "spring", stiffness: 400, damping: 36 }} />}
              <span className="relative">{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ul className="reveal-3 mt-7 grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(220px,auto)] lg:grid-cols-4">
        {products.map((p) => {
          const big = p.slug === "mutual-funds";
          const hit = !slugs || slugs.includes(p.slug);
          return (
            <li key={p.slug} data-match={hit} className={`transition-[opacity,transform] duration-500 ease-out-soft ${span[p.slug] ?? ""} ${hit ? "" : "scale-[0.97] opacity-40 focus-within:opacity-100 hover:opacity-100"}`}>
              <Link href={`/products/${p.slug}`} className={`card flex h-full flex-col justify-between gap-7 p-7 ${big ? "card-deep min-h-80" : ""}`}>
                {big && <svg aria-hidden viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-x-0 top-24 h-[36%] w-full opacity-55"><path d="M0 190 C60 180 90 150 140 140 S230 110 270 80 350 30 400 12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" pathLength="1" className="trace" /></svg>}
                <span className="relative flex items-start justify-between"><span className="badge"><Icon name={p.icon} className="size-6.5" /></span><ArrowUpRight aria-hidden className="go size-6" /></span>
                <span className="relative block">
                  <Heading className={big ? "text-[2rem] leading-[1.15] font-semibold tracking-[-0.03em] lg:text-[2.75rem]" : "text-2xl leading-[1.15] font-semibold tracking-[-0.03em]"}>{p.title}</Heading>
                  <span className={`mt-2 block max-w-[420px] ${big ? "text-white/90" : "text-muted"}`}>{p.short}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
