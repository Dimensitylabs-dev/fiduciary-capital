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
          <Button href="/calculators" variant="ghost" arrow={false}>Plan with calculators</Button>
        </div>
      </PageHero>

      <section className="container-x pb-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-16">
            {item.sections.map((s, si) => (
              <div key={s.heading}>
                <Reveal>
                  <h2 className="font-display text-2xl font-semibold md:text-3xl">{s.heading}</h2>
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
                          <SpotlightCard className="h-full p-6">
                            <span className="text-xs font-bold text-brand-500/60 dark:text-peacock-300/60">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="mt-2 font-semibold">{p.title}</h3>
                            <p className="text-muted mt-2 text-sm leading-relaxed">{p.text}</p>
                          </SpotlightCard>
                        ) : (
                          <div className="flex items-start gap-3 rounded-2xl border border-line bg-[var(--surface)] p-4">
                            <CheckCircle2 className={`mt-0.5 size-5 shrink-0 ${si % 2 ? "text-brand-500" : "text-peacock-500"}`} />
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
              <p className="rounded-3xl border-l-4 border-peacock-400 bg-peacock-50 p-6 font-display text-xl italic dark:bg-peacock-500/10">{item.closing}</p>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="noise relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-600 to-brand-900 p-7 text-white">
              <div className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-peacock-400/40 blur-3xl" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-white/15">
                <Icon name={item.icon} className="size-7" />
              </span>
              <h3 className="relative mt-5 text-xl font-semibold">Not sure where to start?</h3>
              <p className="relative mt-2 text-sm text-white/75">A 20-minute call is enough to understand your goals and suggest a clear next step.</p>
              <a href={site.phoneHref} className="relative mt-6 flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-brand-800 transition-colors hover:bg-peacock-50">
                <Phone className="size-4" /> {site.phone}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="relative mt-3 flex items-center justify-center rounded-full border border-white/30 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                WhatsApp us
              </a>
            </div>
            <nav aria-label={`Other ${kind}`} className="surface mt-5 rounded-[1.75rem] p-3">
              <p className="text-muted px-3 pt-2 pb-3 text-xs font-bold tracking-wider uppercase">More {kind}</p>
              {others.map((o) => (
                <Link key={o.slug} href={`/${kind}/${o.slug}`} className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-brand-50 dark:hover:bg-white/5">
                  <span className="flex items-center gap-2.5">
                    <Icon name={o.icon} className="size-4 text-brand-500 dark:text-peacock-300" />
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
