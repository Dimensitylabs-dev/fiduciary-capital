import { Quote, Star, UserRound } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";

function initials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="surface relative flex w-[320px] shrink-0 flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 md:w-[380px]">
      <Quote className="absolute top-6 right-6 size-10 text-brand-100 dark:text-white/5" />
      <div className="flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-peacock-400 text-sm font-bold text-white">
          {t.anonymous ? <UserRound className="size-5" /> : initials(t.name)}
        </span>
        <span>
          <span className="block text-sm font-semibold">{t.name}</span>
          <span className="text-muted block text-xs">{t.detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, duration, reverse = false }: { items: Testimonial[]; duration: string; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div
        className="animate-marquee flex shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused]"
        style={{ ["--marquee-duration" as string]: duration, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

/** Testimonials scroll right to left; hovering pauses a row so it can be read. */
export function Testimonials({ heading = true }: { heading?: boolean }) {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-peacock-50/60 to-transparent dark:via-peacock-500/[0.04]" />
      {heading && (
        <div className="container-x relative">
          <SectionHeading eyebrow="Testimonials" title="Trusted by families" accent="across Vasai" text="Real conversations, real goals. Here is what investors say about working with us." />
        </div>
      )}
      <div className="relative mt-16 space-y-5">
        <Row items={testimonials.slice(0, half)} duration="60s" />
        <Row items={testimonials.slice(half)} duration="70s" />
      </div>
    </section>
  );
}

export function TestimonialGrid() {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
      {testimonials.map((t, i) => (
        <div key={i} className="[&>figure]:w-full">
          <Card t={t} />
        </div>
      ))}
    </div>
  );
}
