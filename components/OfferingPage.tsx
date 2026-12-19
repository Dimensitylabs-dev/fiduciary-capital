import Link from "next/link";
import type { Offering } from "@/lib/content";
import { site } from "@/lib/site";
import { Closing } from "./layout/Closing";
import { PageIntro } from "./layout/PageIntro";
import { EntryLevels } from "./home/EntryLevels";
import { ButtonLink } from "./ui/Button";

const risk: Record<string, string> = {
  sif: "Investments in Specialized Investment Funds involve relatively higher risk, including potential loss of capital, liquidity risk and market volatility. Read all investment strategy related documents carefully before investing.",
  insurance: "Insurance is the subject matter of solicitation. Read the policy wording carefully before buying.",
  "insurance-services": "Insurance is the subject matter of solicitation. Read the policy wording carefully before buying.",
  "fixed-deposit": "Company fixed deposits carry the credit risk of the issuer. Check the issuer's rating and terms before investing.",
  bonds: "Bonds carry credit, interest rate and liquidity risk. Read the offer documents carefully before investing.",
};
const marketRisk = "This product is subject to market risks, including loss of capital. Read all related documents carefully before investing.";

export function OfferingPage({ item, all, kind }: { item: Offering; all: Offering[]; kind: "products" | "services" }) {
  const label = kind === "products" ? "Products" : "Services";
  const i = all.indexOf(item);
  const next = all[(i + 1) % all.length];
  const note = risk[item.slug] ?? (["direct-equity", "smallcase", "pms-aif"].includes(item.slug) ? marketRisk : site.disclaimer);
  return (
    <>
      <PageIntro title={item.title} text={item.headline.replace(new RegExp(`^${item.title}: `, "i"), "").replace(/^./, (c) => c.toUpperCase()) + "."} parent={{ label, href: `/${kind}` }}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/plan">Plan a goal</ButtonLink>
          <ButtonLink href="/contact" variant="quiet">Request a call</ButtonLink>
        </div>
      </PageIntro>
      <div className="wrap band grid gap-14 lg:grid-cols-[1fr_15rem] lg:gap-20">
        <div className="min-w-0">
          <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{item.intro}</p>
          {item.sections.map((s) => (
            <section key={s.heading} className="mt-16">
              <h2 className="title-sub reveal">{s.heading}</h2>
              {s.body && <p className="lead reveal mt-5 max-w-[62ch]">{s.body}</p>}
              {s.points && (
                <ul className="mt-7">
                  {s.points.map((p) => (
                    <li key={p.text}>
                      <div className={`hover-row py-5 ${p.title ? "grid gap-x-10 gap-y-1 sm:grid-cols-[15rem_1fr]" : ""}`}>
                        {p.title && <h3 className="text-lg leading-snug font-medium">{p.title}</h3>}
                        <p className={p.title ? "text-muted" : "text-lg"}>{p.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {["sif", "pms-aif"].includes(item.slug) && (
            <section className="mt-16"><h2 className="title-sub mb-6">How entry levels compare</h2><EntryLevels /></section>
          )}
          <p className="mt-14 rounded-[28px] border border-mint-strong bg-mint p-7 text-[0.95rem] text-muted">{note}</p>
          <p className="mt-10">Next: <Link href={`/${kind}/${next.slug}`} className="text-link">{next.title}</Link></p>
        </div>
        <nav aria-label={`All ${kind}`} className="hidden lg:block">
          <ul className="sticky top-28 border-l border-line">
            {all.map((o) => (
              <li key={o.slug}><Link href={`/${kind}/${o.slug}`} aria-current={o === item ? "page" : undefined} className={`-ml-px block border-l-2 py-2 pl-5 transition-colors ${o === item ? "border-brand font-medium text-brand" : "border-transparent text-muted hover:text-ink"}`}>{o.title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <Closing title={item.closing.length < 62 ? item.closing : "Want to know if it suits you?"} text="Tell us what you are working towards and we will talk through whether this fits." href="/contact" cta="Request a call" />
    </>
  );
}
