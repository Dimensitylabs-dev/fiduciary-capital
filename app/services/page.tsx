import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/content";
import { Accent } from "@/components/ui/Accent";

export const metadata: Metadata = {
  title: "Services",
  description: "Portfolio guidance, insurance, tax planning, digital investing, goal-based investing and investor education from Fiduciary Capital.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro accent="Services" text="Planning, reviewing and protecting your money, with one team that knows your goals." />
      <section className="wrap band">
        <ul className="reveal-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="card flex h-full min-h-64 flex-col justify-between gap-10 p-7">
                <span className="flex items-start justify-between"><span className="badge"><Icon name={s.icon} className="size-6.5" /></span><ArrowUpRight aria-hidden className="go size-6" /></span>
                <span className="block"><h2 className="title-md">{s.title}</h2><span className="mt-2 block text-muted">{s.short}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Closing title={<>Not sure where <Accent plain>to begin?</Accent></>} text="Tell us what is on your mind. We will work out which of these you need, if any." href="/contact" cta="Request a call" />
    </>
  );
}
