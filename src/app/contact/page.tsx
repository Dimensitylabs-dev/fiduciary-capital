import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Band from "@/components/Band";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Contact us", description: "Call, WhatsApp or write to Fiduciary Capital in Vasai (W)." };

export default function Contact() {
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONTACT.address);
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Talk to a person." lead="Call, message on WhatsApp or write to us. We will come back to you." />
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="wrap">
          <div className="cgrid">
            <a className="cc rv" href={CONTACT.tel}><small>Quick contact</small><b>{CONTACT.phone}</b></a>
            <a className="cc rv d1" href={"mailto:" + CONTACT.email}><small>Support email</small><b>{CONTACT.email}</b></a>
            <a className="cc rv d2" href={map} target="_blank" rel="noopener"><small>Mailing address</small><b>{CONTACT.address}</b></a>
          </div>
          <a className="btn" href={CONTACT.wa} target="_blank" rel="noopener">Message us on WhatsApp</a>
        </div>
      </section>
      <Band />
    </>
  );
}
