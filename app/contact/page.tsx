import type { Metadata } from "next";
import { SocialIcon } from "@/components/layout/Social";
import { PageIntro } from "@/components/layout/PageIntro";
import { EnquiryForm } from "@/components/planner/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Call ${site.phone}, WhatsApp, or visit Fiduciary Capital in Vasai West.`, alternates: { canonical: "/contact" } };

const ways = [
  ["Phone", site.phone, site.phoneHref],
  ["Email", site.email, `mailto:${site.email}`],
  ["Office", `${site.address.line1}, ${site.address.line2}`, site.address.mapsUrl],
];

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Talk" accent="to us" text="Leave your number and we will call you, or reach us directly." />
      <section className="wrap band grid gap-x-20 gap-y-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <dl className="divide-y divide-line border-y border-line">
            {ways.map(([label, value, href]) => (
              <div key={label} className="py-5"><dt className="text-muted">{label}</dt><dd className="mt-1 text-xl font-medium"><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-words transition-colors hover:text-brand">{value}</a></dd></div>
            ))}
          </dl>
          <ButtonLink href={site.whatsapp} variant="quiet" className="mt-7"><SocialIcon name="whatsapp" className="size-5 text-leaf" /> Chat on WhatsApp</ButtonLink>
        </div>
        <div className="glow-card p-[clamp(20px,3.4vw,44px)]"><EnquiryForm title="Request a call" /></div>
      </section>
      <section className="wrap pb-24">
        <h2 className="sr-only">Map</h2>
        <iframe title="Map showing the Fiduciary Capital office in Vasai West" src="https://www.google.com/maps?q=Janaki+Theater+Compound+Par+Naka+Vasai+West+401201&output=embed" className="h-96 w-full rounded-[36px] border border-line dark:hue-rotate-180 dark:invert-[0.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
