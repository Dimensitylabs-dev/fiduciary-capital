import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { Providers } from "@/components/layout/Providers";
import { site } from "@/lib/site";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Fiduciary Capital | Mutual fund distributor in Vasai", template: "%s | Fiduciary Capital" },
  description: site.description,
  openGraph: { type: "website", locale: "en_IN", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0078bc" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/logo-full.png`,
  image: `${site.url}/images/logo-full.png`,
  email: site.email,
  telephone: "+91-9923229632",
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: "Aishwarya Ravindra Mohol" },
  address: { "@type": "PostalAddress", streetAddress: site.address.line1, addressLocality: "Vasai West", addressRegion: "Maharashtra", postalCode: "401201", addressCountry: "IN" },
  sameAs: [site.socials.facebook, site.socials.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning data-scroll-behavior="smooth" className={`${geist.variable} ${instrument.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <a href="#main" className="sr-only z-[100] rounded-lg bg-brand-fill px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
