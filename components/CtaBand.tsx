import { Phone } from "lucide-react";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Your goals deserve a plan, not a guess.",
  text = "Book a free, no-obligation conversation. We will listen first, then map a clear path to the life you are working towards.",
}: { title?: string; text?: string }) {
  return (
    <section className="container-x py-20 md:py-28">
      <Reveal>
        <div className="noise relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-14 text-white md:px-16 md:py-20">
          <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-peacock-400/40 blur-[90px]" />
          <div className="pointer-events-none absolute -right-10 -bottom-32 size-96 rounded-full bg-brand-300/30 blur-[100px]" />
          <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-25" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden>
            <path d="M0 140 C 200 130, 300 90, 450 100 S 700 40, 850 55 S 1080 10, 1200 0" stroke="white" strokeWidth="2" fill="none" />
            <path d="M0 160 L0 140 C 200 130, 300 90, 450 100 S 700 40, 850 55 S 1080 10, 1200 0 L1200 160Z" fill="url(#cg)" />
            <defs>
              <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="white" stopOpacity="0.5" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-semibold md:text-5xl">{title}</h2>
              <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="light">Request a call</Button>
              <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10">
                <Phone className="size-4" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
