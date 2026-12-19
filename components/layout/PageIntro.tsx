import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Accent } from "../ui/Accent";
import { Backdrop } from "../ui/Backdrop";

/** `accent` is the part of the title set in the serif gradient; it always comes last. */
type Props = { title?: string; accent?: string; text?: string; parent?: { label: string; href: string }; children?: ReactNode };

export function PageIntro({ title = "", accent, text, parent, children }: Props) {
  const name = [title, accent].filter(Boolean).join(" ");
  const crumbs = [{ label: "Home", href: "/" }, ...(parent ? [parent] : [])];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...crumbs, { label: name, href: undefined }].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: `${site.url}${c.href}` } : {}) })),
  };
  return (
    <section className="relative overflow-clip border-b border-line">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Backdrop />
      <div className="wrap relative pt-14 pb-16 md:pt-20 md:pb-24">
        {parent && <nav aria-label="Breadcrumb"><Link href={parent.href} className="eyebrow hover:text-ink">All {parent.label.toLowerCase()}</Link></nav>}
        <h1 className={`title-xl ${name.length > 40 ? "max-w-[24ch] !text-[clamp(2.25rem,4.2vw,3.75rem)] !leading-[1.06]" : "max-w-[18ch]"}`}>
          <span className="line-up"><span>{title}{title && accent && " "}{accent && <Accent>{accent}</Accent>}</span></span>
        </h1>
        {text && <p className="lead enter mt-7 max-w-[58ch]">{text}</p>}
        {children && <div className="enter mt-9">{children}</div>}
      </div>
    </section>
  );
}
