import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="December 2026"
      sections={[
        { h: "About this website", p: [`This website is operated by ${site.name}, an AMFI-registered mutual fund distributor (${site.registrations.arn}). By using it you agree to these terms.`] },
        { h: "Not an offer or advice", p: ["Content on this website is for general information and investor education. It is not an offer to buy or sell any product, and not personalised investment advice. Please consult us before making any investment decision."] },
        { h: "Market risk", p: [site.disclaimer, "Insurance is the subject matter of solicitation. PMS, AIF and SIF products carry higher risks and minimum investment requirements; read all disclosure documents carefully."] },
        { h: "Calculators", p: ["Calculator results are illustrative, based on the assumptions you enter, and do not guarantee any return or outcome."] },
        { h: "Commission disclosure", p: ["As a mutual fund distributor we receive commission from asset management companies on the schemes our clients invest in. Details of commission are available on request and in scheme documents."] },
        { h: "Third-party platforms", p: ["Client login and online transactions are provided through the FundzBazar platform of Prudent Corporate Advisory Services Limited and are governed by its own terms and privacy policy."] },
        { h: "Intellectual property", p: [`All content, logos and design on this website belong to ${site.name} unless stated otherwise and may not be reused without permission.`] },
        { h: "Governing law", p: ["These terms are governed by the laws of India, with courts in Maharashtra having jurisdiction."] },
      ]}
    />
  );
}
