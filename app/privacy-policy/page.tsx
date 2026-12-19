import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { h: "Who we are", p: [`${site.name} is an AMFI-registered mutual fund distributor (${site.registrations.arn}) and APMI-registered PMS distributor (${site.registrations.aprn}) based in Vasai, Maharashtra. We are associated with Prudent Corporate Advisory Services Limited ("Prudent") as a channel partner, and use its FundzBazar platform to offer online investing.`] },
        { h: "Information we collect", p: ["When you contact us or become a client we may collect your name, phone number, email address, PAN, address, bank details, nominee details, investment preferences and other information needed to complete KYC and process transactions.", "When you browse this website we may collect basic technical information such as browser type and pages visited, to keep the site secure and improve it."] },
        { h: "How we use it", p: ["To respond to your enquiries, provide advice and services you request, complete KYC and regulatory requirements, process transactions through our platform partners, send portfolio reviews and important updates, and meet our legal obligations.", "We never sell your personal information."] },
        { h: "Sharing", p: ["We share information only with parties needed to serve you, such as asset management companies, registrars (CAMS, KFintech), KYC registration agencies, insurers, our platform partner Prudent/FundzBazar, and regulators or authorities when required by law."] },
        { h: "Security and retention", p: ["We use reasonable technical and organisational safeguards to protect your information, and retain it for as long as required to serve you and to meet regulatory record-keeping obligations."] },
        { h: "Your choices", p: [`You may ask us to access, correct or update your information, or to stop sending you marketing messages, by writing to ${site.email}.`] },
        { h: "Contact", p: [`${site.name}, ${site.address.line1}, ${site.address.line2}. Email ${site.email}, phone ${site.phone}.`] },
      ]}
    />
  );
}
