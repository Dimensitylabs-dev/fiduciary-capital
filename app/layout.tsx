import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions, ScrollProgress } from "@/components/FloatingActions";
import { PageTransition } from "@/components/PageTransition";
import { site } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fiduciary Capital | Mutual Fund Distributor in Vasai",
    template: "%s | Fiduciary Capital",
  },
  description: site.description,
  keywords: [
    "mutual fund distributor Vasai",
    "SIP investment",
    "retirement planning",
    "child education planning",
    "goal based investing",
    "financial advisor Vasai Virar",
    "PMS AIF distributor",
    "Fiduciary Capital",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Fiduciary Capital | Invest to achieve your financial goals",
    description: site.description,
    images: [{ url: "/images/logo-full.png", width: 1410, height: 335, alt: "Fiduciary Capital" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#05090d" },
    { media: "(prefers-color-scheme: dark)", color: "#05090d" },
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
    <html lang="en-IN" suppressHydrationWarning className={`${manrope.variable} ${syne.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">
            Skip to content
          </a>
          <ScrollProgress />
          <Header />
          <main id="main" className="pb-20">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
