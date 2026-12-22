import type { Metadata, Viewport } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Manrope, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
const sans = Manrope({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const head = localFont({ src: [{ path: "./fonts/satoshi-400.woff2", weight: "400" }, { path: "./fonts/satoshi-500.woff2", weight: "500" }, { path: "./fonts/satoshi-700.woff2", weight: "700" }, { path: "./fonts/satoshi-900.woff2", weight: "900" }], variable: "--f-head", display: "swap" });
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chrome from "@/components/Chrome";
import Motion from "@/components/Motion";
import Dock from "@/components/Dock";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: { default: "Fiduciary Capital — Mutual funds & investment planning", template: "%s — Fiduciary Capital" },
  description: "AMFI registered mutual fund distributor. Mutual funds, PMS/AIF, SIF, bonds, insurance and goal-based planning. ARN-175518.",
};
export const viewport: Viewport = { themeColor: "#f3efe6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${head.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Chrome />
        <Motion />
        <Dock />
        <SmoothScroll />
      </body>
    </html>
  );
}
