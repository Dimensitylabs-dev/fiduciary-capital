import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chrome from "@/components/Chrome";

export const metadata: Metadata = {
  title: { default: "Fiduciary Capital — Mutual funds & investment planning", template: "%s — Fiduciary Capital" },
  description: "AMFI registered mutual fund distributor. Mutual funds, PMS/AIF, SIF, bonds, insurance and goal-based planning. ARN-175518.",
};
export const viewport: Viewport = { themeColor: "#08172b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Chrome />
      </body>
    </html>
  );
}
