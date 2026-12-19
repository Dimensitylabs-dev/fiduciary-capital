import type { Metadata } from "next";
import { FounderPhoto } from "@/components/home/Founder";
import { ProcessStory } from "@/components/home/ProcessStory";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { site } from "@/lib/site";
import { Accent } from "@/components/ui/Accent";

export const metadata: Metadata = {
  title: "About us",
  description: `Founded in ${site.founded} by ${site.founder}, Fiduciary Capital provides financial services to individuals and families from Vasai, Maharashtra.`,
  alternates: { canonical: "/about" },
};

const path = [
  ["Engineering and finance", "Bachelor of Engineering from Mumbai University, then a postgraduate degree in finance from Symbiosis International University."],
  ["Treasury, Axis Bank", "Foreign exchange deals for capital account transactions such as FDI and ODI, and for inward and outward current account transactions."],
  ["Corporate forex, IndusInd Bank", "Foreign exchange deals for large corporate clients."],
  [`Fiduciary Capital, ${site.founded}`, "Her own consultancy, working across risk management, tax planning, loans, fund raising and private equity."],
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About" accent="Fiduciary Capital" text={`Founded in ${site.founded} to give clients professional financial services across every area of their money.`} />
      <section className="wrap band grid gap-x-20 gap-y-14 lg:grid-cols-[auto_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start"><FounderPhoto priority /></div>
        <div>
          <h2 className="title-lg">Aishwarya Ravindra Mohol</h2>
          <p className="lead mt-2">Founder</p>
          <p className="mt-8 max-w-[56ch] text-xl leading-relaxed">Aishwarya spent five years in banking before starting Fiduciary Capital. Today she works directly with the individuals and families who invest through it.</p>
          <ol className="mt-12 border-l-2 border-mint-strong">
            {path.map(([title, text]) => (
              <li key={title} className="reveal relative pb-10 pl-8 last:pb-0">
                <span aria-hidden className="absolute top-2 -left-[9px] size-4 rounded-full border-4 border-page bg-leaf" />
                <h3 className="title-md">{title}</h3>
                <p className="mt-1.5 max-w-[52ch] text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-mint">
        <div className="wrap band">
          <h2 className="title-lg reveal max-w-[24ch]">How we are registered, and <Accent>how we are paid</Accent></h2>
          <div className="mt-8 grid gap-x-16 gap-y-6 text-lg md:grid-cols-2">
            <p>We are an AMFI-registered mutual fund distributor and SIF distributor ({site.registrations.arn}), and an APMI-registered PMS distributor ({site.registrations.aprn}).</p>
            <p>As a distributor we earn commission from fund houses, which is disclosed in scheme documents. Online investing runs on the FundzBazar platform from Prudent Corporate Advisory Services.</p>
          </div>
        </div>
      </section>
      <section className="wrap band">
        <h2 className="title-lg reveal mb-12">How we <Accent>work with you</Accent></h2>
        <ProcessStory />
      </section>
      <Closing title={<>Meet us in Vasai, <Accent plain>or on a call.</Accent></>} text={`${site.address.line1}, ${site.address.line2}.`} href="/contact" cta="Request a call" />
    </>
  );
}
