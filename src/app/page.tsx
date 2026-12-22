import Link from "next/link";
import Calculator from "@/components/Calculator";
import Motif from "@/components/Motif";
import Timeline from "@/components/Timeline";
import Band from "@/components/Band";
import Ticker from "@/components/Ticker";
import Dawn from "@/components/Dawn";
import GoalPath from "@/components/GoalPath";
import { Words } from "@/components/Words";
import { CONTACT, FORMS, PRODUCTS, SERVICES, href } from "@/lib/site";

const ArrowI = () => (<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>);

export default function Home() {
  return (
    <>
      <div className="hero home">
        <Dawn />
        <div className="wrap hero-g">
          <div>
            <span className="eyebrow">Mutual funds · PMS · SIF · Insurance</span>
            <h1><Words text="Plan the life you want." /> <em><Words text="We build the portfolio." start={5} /></em></h1>
            <p className="lead">Mutual funds, PMS/AIF, SIF, bonds, fixed deposits and insurance, planned around goals you name, by a team you can call, message or meet in Vasai.</p>
            <div className="cta">
              <Link className="btn p" href="/contact">Request a call</Link>
              <a className="btn" href={CONTACT.wa} target="_blank" rel="noopener">WhatsApp us</a>
              <a className="btn ghost" href={CONTACT.login} target="_blank" rel="noopener">Client login</a>
            </div>
          </div>
          <div className="card calc"><Calculator /></div>
        </div>
      </div>

      <Ticker />

      <section id="path">
        <div className="wrap">
          <div className="sh rv">
            <div><span className="eyebrow">Your route</span><h2 className="t">Your goals are the destination. <em>We plan the route.</em></h2></div>
            <p>Pick a stop to work out the monthly amount it needs.</p>
          </div>
          <GoalPath />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="why">
            {[
              ["A named advisor", "Fiduciary Capital was founded in 2020 by Ms. Aishwarya Ravindra Mohol. You know who is accountable for your plan."],
              ["An office you can visit", "Janaki Theater Compound, ParNaka, Vasai (W). Come in with your statements and talk it through."],
              ["A reply on WhatsApp", "Message +91 99232 29632 any time. Questions about a fund, a form or a goal get a person, not a ticket."],
            ].map(([t, d], i) => (<div key={t} className={"why-c rv d" + i}><span>0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>))}
          </div>
        </div>
      </section>

      <section id="life" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh rv">
            <div><span className="eyebrow">What it is for</span><h2 className="t">Money grows. <em>So does the life it pays for.</em></h2></div>
            <p>Pick a picture to see what monthly amount gets you there.</p>
          </div>
          <div className="life">
            {[
              ["home", "home", "A home of your own", "Plan the down payment years ahead."],
              ["education", "education", "A child's education", "Fund the year they need it, not the year you worry."],
              ["travel", "vacation", "Holidays you dream of", "Set aside for the trip before it is booked."],
              ["retirement", "retirement", "A calm retirement", "A corpus that works while you rest."],
            ].map(([img, g, t, d], i) => (
              <Link key={img} href={`/calculators?g=${g}`} className={"life-c rv d" + (i % 4)} data-cursor="Plan it">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/illustrations/${img}.svg`} alt="" width={600} height={440} loading="lazy" />
                <h3>{t}</h3><p>{d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="products">
        <div className="wrap">
          <div className="sh rv">
            <div><span className="eyebrow">Products</span><h2 className="t">Everything under one roof</h2></div>
            <p>Press a number key to jump straight to a product.</p>
          </div>
          <div className="bento">
            {PRODUCTS.map((p, i) => (
              <Link key={p.slug} href={href(p)} className={"tile rv" + (i === 0 ? " t-big" : i === 7 ? " t-wide" : "")}>
                <kbd className="k">{i + 1}</kbd>
                <Motif id={p.slug} />
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <span className="go"><ArrowI /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="questions">
        <div className="wrap split">
          <div className="stick rv">
            <span className="eyebrow">Before you invest</span>
            <h2 className="t" style={{ marginTop: 14 }}>Five questions to ask any advisor. <em>Including us.</em></h2>
            <p style={{ color: "var(--muted)", marginTop: 14, maxWidth: 380 }}>A good advisor welcomes these. Here is what a good answer sounds like.</p>
          </div>
          <div className="qa rv">
            {[
              ["Are you registered, and what is your number?", "A distributor should give you an AMFI registration number (ARN) and be happy for you to verify it. Ours is ARN-175518."],
              ["How are you paid for what you recommend?", "You should get a plain answer, in writing if you ask, about whether you pay a fee or the fund house pays a commission."],
              ["Why this fund and not the others in its category?", "Look for reasons tied to your goal and timeline, not only last year's return."],
              ["What happens if markets fall sharply?", "A good plan has an answer ready: how much you can hold through a fall, and what you will do and not do."],
              ["How often will we review this, and who will I talk to?", "The answer should name a person and a rhythm, such as a review at least once a year."],
            ].map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}
          </div>
        </div>
      </section>

      <section id="services" className="dark">
        <div className="wrap">
          <div className="sh rv">
            <div><span className="eyebrow">Services</span><h2 className="t">Advice that sits on top of the products</h2></div>
            <p>Reviews, planning and education, so the products work together.</p>
          </div>
          <div className="idx rv">
            {SERVICES.map((s, i) => (
              <Link key={s.slug} href={href(s)}>
                <span className="n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="ar"><ArrowI /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="process">
        <div className="wrap split">
          <div className="stick rv">
            <span className="eyebrow" style={{ color: "var(--brand)" }}>How it works</span>
            <h2 className="t" style={{ marginTop: 14 }}>Four steps, no jargon.</h2>
            <p style={{ color: "var(--muted)", marginTop: 14, maxWidth: 360 }}>From the first call to regular reviews, every step is tied to a goal you have named.</p>
            <Link className="btn p" style={{ marginTop: 24 }} href="/contact">Start with a call</Link>
          </div>
          <Timeline steps={[
            { t: "Talk", d: "A short call to understand your goals, timeline and comfort with risk." },
            { t: "Plan", d: "We map each goal to a suitable mix of products and a monthly amount." },
            { t: "Invest", d: "Complete KYC and forms online. Start a SIP or a lump sum." },
            { t: "Review", d: "Periodic reviews and rebalancing so the plan stays on track." },
          ]} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap fo">
          <div className="rv">
            <span className="eyebrow" style={{ color: "var(--brand)" }}>Our approach</span>
            <blockquote style={{ marginTop: 18 }}>“Diversified portfolios, low fees and expert management, to help you achieve your financial goals.”</blockquote>
            <cite>Fiduciary Capital · <Link href="/about" style={{ color: "var(--brand-d)", fontWeight: 600 }}>Read our story →</Link></cite>
          </div>
          <div className="facts rv d1">
            <div><small>Founded</small><b>2020</b></div>
            <div><small>Founder</small><b>Ms. Aishwarya Ravindra Mohol</b></div>
            <div><small>Based in</small><b>Vasai (W), Maharashtra</b></div>
          </div>
        </div>
      </section>

      <section id="forms" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh rv">
            <div><span className="eyebrow">Downloads</span><h2 className="t">Forms</h2></div>
            <p>Opens on our partner&apos;s form portal.</p>
          </div>
          <div className="forms rv">
            {FORMS.map(([n, u]) => (<a key={n} href={u} target="_blank" rel="noopener">{n}<span>↗</span></a>))}
          </div>
        </div>
      </section>

      <Band />
    </>
  );
}
