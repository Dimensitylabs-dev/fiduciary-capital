import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import PageHero from "@/components/PageHero";
import Band from "@/components/Band";

export const metadata: Metadata = { title: "Calculators", description: "SIP, child education, wedding, home, car, vacation, retirement and custom goal calculators." };

export default function Calculators() {
  return (
    <>
      <PageHero crumbs={[{ label: "Calculators" }]} title="Plan for your future." lead="Intuitive calculators to size up the goals you are working towards. Move a slider and everything updates." />
      <section style={{ paddingTop: 56 }}>
        <div className="wrap split">
          <div className="card calc" style={{ boxShadow: "0 30px 60px -30px rgba(8,23,43,.3)" }}><Calculator /></div>
          <div className="art stick">
            <h2>How these estimates work</h2>
            <ul className="cards one">
              <li><b>SIP</b>Future value of a fixed monthly investment, compounded monthly at the return you choose.</li>
              <li><b>Goals</b>Today&apos;s cost is inflated to the goal date, then converted to the monthly SIP that reaches it.</li>
              <li><b>Retirement</b>Monthly expense is inflated to retirement, and the corpus is taken as 25 times the yearly expense.</li>
            </ul>
            <p className="disc">These are illustrations, not promises. Returns are not guaranteed and actual results will vary.</p>
          </div>
        </div>
      </section>
      <Band />
    </>
  );
}
