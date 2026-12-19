import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "./SocialIcons";
import { Logo } from "./Logo";
import { products, services } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[#05090d] text-[#eef5f8]">
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              A personal practice in Vasai, helping families invest with purpose since {site.founded}. Founded by {site.founder}.
            </p>
            <SocialLinks className="mt-7" />
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-brand-300 uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {[
                ["About us", "/about"],
                ["Image gallery", "/gallery"],
                ["Achievements", "/achievements"],
                ["Testimonials", "/testimonials"],
                ["Calculators", "/calculators"],
                ["Blog", "/blog"],
                ["Contact us", "/contact"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="inline-block transition-all hover:translate-x-1 hover:text-white">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-brand-300 uppercase">What we offer</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {[...services.slice(0, 3).map((s) => [s.title, `/services/${s.slug}`]), ...products.slice(0, 3).map((p) => [p.title, `/products/${p.slug}`])].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="inline-block transition-all hover:translate-x-1 hover:text-white">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-brand-300 uppercase">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li>
                <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  <span>{site.address.line1},<br />{site.address.line2}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-300" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-300" /> {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 text-xs leading-relaxed text-white/50">
          <p className="font-semibold text-white/75">
            {site.registrations.line} · {site.registrations.arn} · {site.registrations.aprn}
          </p>
          <p className="mt-2">Disclaimer: {site.disclaimer}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row">
          <p>© {year} Fiduciary Capital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
