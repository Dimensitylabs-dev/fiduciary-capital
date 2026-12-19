import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Talk to Fiduciary Capital in Vasai West. Call ${site.phone}, WhatsApp or email ${site.email}.`,
  alternates: { canonical: "/contact" },
};

const cards = [
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Visit us", value: `${site.address.line1}, ${site.address.line2}`, href: site.address.mapsUrl },
  { icon: Clock, label: "Office hours", value: "Mon to Sat, 10:00 am to 7:00 pm" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's talk about" accent="your goals." text="Call, WhatsApp, drop by our Vasai office, or send a message and we'll call you back." crumbs={[{ label: "Contact" }]} />
      <section className="container-x pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            {cards.map((c, i) => {
              const inner = (
                <div className="surface group flex items-start gap-4 rounded-3xl p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-peacock-400 text-white transition-transform group-hover:scale-110 group-hover:rotate-6">
                    <c.icon className="size-5" />
                  </span>
                  <span>
                    <span className="text-muted block text-xs font-semibold tracking-wider uppercase">{c.label}</span>
                    <span className="mt-1 block font-semibold">{c.value}</span>
                  </span>
                </div>
              );
              return (
                <Reveal key={c.label} delay={i * 0.08}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{inner}</a>
                  ) : (
                    inner
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={0.35}>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 rounded-3xl bg-[#25D366] p-5 font-semibold text-white transition-transform hover:-translate-y-0.5">
                <SocialIcon name="whatsapp" className="size-6" /> Chat on WhatsApp
              </a>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="overflow-hidden rounded-3xl border border-line">
                <iframe
                  title="Fiduciary Capital office location"
                  src="https://www.google.com/maps?q=Janaki+Theater+Compound+Par+Naka+Vasai+West+401201&output=embed"
                  className="h-64 w-full grayscale-[30%] dark:invert-[0.9] dark:hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
