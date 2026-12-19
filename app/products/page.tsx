import type { Metadata } from "next";
import { EntryLevels } from "@/components/home/EntryLevels";
import { ProductExplorer } from "@/components/home/ProductExplorer";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { Accent } from "@/components/ui/Accent";

export const metadata: Metadata = {
  title: "Investment products",
  description: "Mutual funds, insurance, PMS and AIF, direct equity, fixed deposits, bonds, smallcase and SIF, explained in plain language.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro accent="Products" text="Start with what you want your money to do, then read how each option works and what to watch for." />
      <section className="wrap band"><ProductExplorer as="h2" /></section>
      <section className="wrap band !pt-0">
        <h2 className="title-lg reveal mb-8 max-w-[22ch]">How much you need to <Accent>get started</Accent></h2>
        <EntryLevels />
        <p className="mt-4 text-sm text-muted">Bars use a logarithmic scale. Entry levels vary by scheme and provider.</p>
      </section>
      <Closing />
    </>
  );
}
