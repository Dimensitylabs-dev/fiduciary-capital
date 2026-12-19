import Image from "next/image";
import Link from "next/link";
import { products, services } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./Social";

const columns = [
  { title: "Products", links: products.map((p) => [p.title, `/products/${p.slug}`]) },
  { title: "Services", links: services.map((s) => [s.title, `/services/${s.slug}`]) },
  { title: "Company", links: [["About us", "/about"], ["Achievements", "/achievements"], ["Testimonials", "/testimonials"], ["Gallery", "/gallery"], ["Calculators", "/calculators"], ["Blog", "/blog"], ["Contact", "/contact"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pb-20 md:pb-0">
      <Image src="/images/logo-mark.png" alt="" width={335} height={335} className="pointer-events-none absolute -right-24 -bottom-24 size-96 opacity-[0.06]" />
      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <address className="mt-7 space-y-1 text-muted not-italic">
            <p><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">{site.address.line1}<br />{site.address.line2}</a></p>
            <p className="pt-3"><a href={site.phoneHref} className="transition-colors hover:text-brand">{site.phone}</a></p>
            <p><a href={`mailto:${site.email}`} className="transition-colors hover:text-brand">{site.email}</a></p>
          </address>
          <div className="mt-7"><SocialLinks /></div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-medium">{c.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[0.975rem] text-muted">
                {c.links.map(([label, href]) => <li key={href}><Link href={href} className="line-link">{label}</Link></li>)}
                {c.title === "Company" && <li><a href={site.clientLogin} target="_blank" rel="noopener noreferrer" className="line-link">Client login</a></li>}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap relative border-t border-line py-8 text-sm text-muted">
        <p className="max-w-[95ch]">{site.disclaimer}</p>
        <p className="mt-3 max-w-[95ch]">AMFI-registered mutual fund distributor and SIF distributor, {site.registrations.arn}. APMI-registered PMS distributor, {site.registrations.aprn}. Insurance is the subject matter of solicitation.</p>
        <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-3">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p className="flex gap-6"><Link href="/privacy-policy" className="transition-colors hover:text-brand">Privacy policy</Link><Link href="/terms" className="transition-colors hover:text-brand">Terms and conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
