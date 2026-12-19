import { Phone } from "lucide-react";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Your goals deserve a plan, not a guess.",
  text = "Book a conversation. We will listen first, then map a clear path to the life you are working towards.",
}: { title?: string; text?: string }) {
  return (
    <section className="bg-brand-500 py-20 text-white md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="display text-4xl leading-[0.95] md:text-6xl">{title}</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="warm">Request a call</Button>
              <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10">
                <Phone className="size-4" /> {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
