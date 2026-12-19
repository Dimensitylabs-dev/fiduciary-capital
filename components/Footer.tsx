import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "./SocialIcons";
import { products, services } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="noise relative overflow-hidden bg-brand-950 text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 size-[420px] rounded-full bg-peacock-400/15 blur-[100px]" />
      <Image
        src="/images/logo-mark-dark.png"
        alt=""
        width={520}
        height={520}
        className="animate-spin-slow pointer-events-none absolute -right-32 -top-24 opacity-[0.05]"
      />

      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo-mark-dark.png" alt="" width={48} height={48} />
              <span className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold tracking-tight">Fiduciary</span>
                <span className="mt-1 text-[0.65rem] font-bold tracking-[0.5em] text-white/60">CAPITAL</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Delivering trusted financial solutions with a commitment to quality, transparency and client
              satisfaction, helping families across Vasai and beyond invest with purpose since {site.founded}.
            </p>
            <SocialLinks className="mt-7" />
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-peacock-300 uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[
                ["About us", "/about"],
                ["Achievements & gallery", "/achievements"],
                ["Testimonials", "/testimonials"],
                ["Financial calculators", "/calculators"],
                ["Insights", "/insights"],
                ["Contact us", "/contact"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="inline-block transition-all hover:translate-x-1 hover:text-white">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-peacock-300 uppercase">What we offer</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[...services.slice(0, 3).map((s) => [s.title, `/services/${s.slug}`]), ...products.slice(0, 3).map((p) => [p.title, `/products/${p.slug}`])].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="inline-block transition-all hover:translate-x-1 hover:text-white">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-peacock-300 uppercase">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li>
                <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-peacock-300" />
                  <span>{site.address.line1},<br />{site.address.line2}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-peacock-300" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-peacock-300" /> {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-xs leading-relaxed text-white/55">
          <p className="font-semibold text-white/80">
            {site.registrations.line} · {site.registrations.arn} · {site.registrations.aprn}
          </p>
          <p className="mt-2">Disclaimer: {site.disclaimer}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row">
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
