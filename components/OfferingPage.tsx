import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { PageHero } from "./PageHero";
import { Reveal } from "./ui/Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";
import { Button } from "./ui/Button";
import { Icon } from "./Icon";
import { CtaBand } from "./CtaBand";
import type { Offering } from "@/lib/content";
import { site } from "@/lib/site";

export function OfferingPage({ item, all, kind }: { item: Offering; all: Offering[]; kind: "services" | "products" }) {
  const others = all.filter((o) => o.slug !== item.slug);
  return (
    <>
      <PageHero
        eyebrow={item.title}
        title={item.headline}
        text={item.intro}
        crumbs={[{ label: kind === "services" ? "Services" : "Products" }, { label: item.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Speak to an advisor</Button>
          <Button href="/calculators" variant="ghostOnDark" arrow={false}>Plan with calculators</Button>
        </div>
      </PageHero>

      <section className="container-x py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-16">
            {item.sections.map((s) => (
              <div key={s.heading}>
                <Reveal>
                  <h2 className="display text-2xl md:text-3xl">{s.heading}</h2>
                </Reveal>
                {s.body && (
                  <Reveal delay={0.1}>
                    <p className="text-muted mt-4 max-w-3xl text-[1.02rem] leading-relaxed">{s.body}</p>
                  </Reveal>
                )}
                {s.points && (
                  <div className={`mt-8 grid gap-4 ${s.points.some((p) => p.title) ? "sm:grid-cols-2" : ""}`}>
                    {s.points.map((p, i) => (
                      <Reveal key={i} delay={(i % 4) * 0.07}>
                        {p.title ? (
                          <SpotlightCard className="h-full">
                            <span className="text-xs font-bold text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="mt-2 font-semibold">{p.title}</h3>
                            <p className="text-muted mt-2 text-sm leading-relaxed">{p.text}</p>
                          </SpotlightCard>
                        ) : (
                          <div className="flex items-start gap-3 border-t border-line py-4">
                            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-500" />
                            <span>{p.text}</span>
                          </div>
                        )}
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Reveal>
              <p className="display border-t border-line pt-8 text-2xl text-brand-600 dark:text-brand-300">{item.closing}</p>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-t border-line pt-6">
              <Icon name={item.icon} className="size-8 text-brand-500" />
              <h3 className="display mt-5 text-3xl">Not sure where to start?</h3>
              <p className="text-muted mt-3 text-sm leading-relaxed">A 20-minute call is enough to understand your goals and suggest a clear next step.</p>
              <a href={site.phoneHref} className="mt-6 flex items-center gap-2 text-lg font-semibold text-brand-500">
                <Phone className="size-4" /> {site.phone}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex text-sm font-semibold hover:text-brand-500">
                WhatsApp us
              </a>
            </div>
            <nav aria-label={`Other ${kind}`} className="mt-8">
              <p className="text-muted pb-3 text-xs font-bold tracking-wider uppercase">More {kind}</p>
              {others.map((o) => (
                <Link key={o.slug} href={`/${kind}/${o.slug}`} className="group flex items-center justify-between border-t border-line py-3 text-sm font-medium transition-colors hover:text-brand-500">
                  <span className="flex items-center gap-2.5">
                    <Icon name={o.icon} className="size-4 text-brand-500" />
                    {o.title}
                  </span>
                  <ArrowUpRight className="size-4 opacity-0 transition-all group-hover:opacity-100" />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
