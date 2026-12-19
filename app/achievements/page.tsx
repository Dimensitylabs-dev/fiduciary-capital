import type { Metadata } from "next";
import { Achievements } from "@/components/home/Achievements";
import { Gallery } from "@/components/home/Gallery";
import { Closing } from "@/components/layout/Closing";
import { PageIntro } from "@/components/layout/PageIntro";
import { Accent } from "@/components/ui/Accent";

export const metadata: Metadata = { title: "Achievements", description: "Registrations and milestones at Fiduciary Capital since 2020.", alternates: { canonical: "/achievements" } };

export default function AchievementsPage() {
  return (
    <>
      <PageIntro accent="Achievements" text="What we have built since 2020, and the registrations that let us do it." />
      <section className="wrap band"><h2 className="sr-only">Milestones</h2><Achievements /></section>
      <section className="wrap band !pt-0"><h2 className="title-lg reveal mb-9">From our <Accent>programmes</Accent></h2><Gallery /></section>
      <Closing />
    </>
  );
}
