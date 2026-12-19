import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions, ScrollProgress } from "@/components/FloatingActions";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"], axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fiduciary Capital | Mutual Fund Distributor in Vasai for Retirement & Child Goals",
    template: "%s | Fiduciary Capital",
  },
  description: site.description,
  keywords: [
    "mutual fund distributor Vasai",
    "SIP investment",
    "retirement planning",
    "child education planning",
    "child wedding planning",
    "goal based investing",
    "financial advisor Vasai Virar",
    "PMS AIF distributor",
    "tax saving investments",
    "Fiduciary Capital",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Fiduciary Capital | Invest with purpose. Grow with trust.",
    description: site.description,
    images: [{ url: "/images/logo-full.png", width: 1410, height: 335, alt: "Fiduciary Capital" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#040c16" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo-full.png`,
  email: site.email,
  telephone: "+91-9923229632",
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: "Aishwarya Ravindra Mohol" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Janaki Theater Compound, Par Naka",
    addressLocality: "Vasai West",
    addressRegion: "Maharashtra",
    postalCode: "401201",
    addressCountry: "IN",
  },
  areaServed: ["Vasai", "Virar", "Nalasopara", "Mumbai", "Palghar"],
  sameAs: Object.values(site.socials).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${jakarta.variable} ${fraunces.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white">
            Skip to content
          </a>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
