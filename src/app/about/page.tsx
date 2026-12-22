import type { Metadata } from "next";
import Link from "next/link";
import content from "@/data/content.json";
import PageHero from "@/components/PageHero";
import Band from "@/components/Band";

export const metadata: Metadata = { title: "About us", description: "Fiduciary Capital was founded in 2020 to provide professional financial services." };

export default function About() {
  const a = (content as unknown as Record<string, { story: string; why: string }>)._about;
  const paras = a.story.split(/(?<=\.)\s+(?=[A-Z])/);
  const lead = paras.slice(0, 2).join(" ");
  const bio = paras.slice(2).join(" ");
  return (
    <>
      <PageHero crumbs={[{ label: "About us" }]} title="Invest to achieve your financial goals." lead={lead} chips={["Founded 2020", "Vasai (W)"]} />
      <div className="wrap doc">
        <aside className="toc"><small>On this page</small><a className="on" href="#founder">Founder</a><a href="#why">Why invest with us</a></aside>
        <article className="art">
          <section id="founder" className="rv">
            <h2>The founder</h2>
            <p>{bio}</p>
            <ul className="cards">
              <li><b>Education</b>Bachelor of Engineering, Mumbai University. Post-graduate in Finance, Symbiosis International University.</li>
              <li><b>Banking background</b>Five years in banking: Treasury at Axis Bank, then forex deals for large corporates at IndusInd Bank.</li>
            </ul>
          </section>
          <section id="why" className="rv">
            <h2>Why invest with us</h2>
            <p className="lede">{a.why}</p>
            <p>Read how we work across <Link href="/products/mutual-funds" style={{ color: "var(--brand-d)", fontWeight: 600 }}>products</Link> and <Link href="/services/goal-based-investment" style={{ color: "var(--brand-d)", fontWeight: 600 }}>services</Link>.</p>
          </section>
        </article>
      </div>
      <Band />
    </>
  );
}
