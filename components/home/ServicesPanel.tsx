import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { services } from "@/lib/content";

export function ServicesPanel({ children, as: Heading = "h3" }: { children: ReactNode; as?: "h2" | "h3" }) {
  return (
    <div className="relative overflow-hidden rounded-[40px] bg-[linear-gradient(160deg,#082a41,#07202f)] p-[clamp(24px,5vw,72px)] text-white">
      <div aria-hidden className="blob -top-36 -left-32 size-[26rem] bg-[#0078bc] opacity-35" />
      <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-18 gap-y-10">
        <div className="self-start">{children}</div>
        <ul className="reveal-2 border-t border-white/15">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="service-row">
                <span aria-hidden className="text-[0.95rem] font-medium tracking-wider text-[#8fd0f5]">0{i + 1}</span>
                <span><Heading className="title-md">{s.title}</Heading><span className="mt-1 block text-white/80">{s.short}</span></span>
                <ArrowRight aria-hidden className="go size-6.5 text-[#8fd0f5]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
