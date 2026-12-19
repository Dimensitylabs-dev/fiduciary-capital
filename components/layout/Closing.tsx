import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Accent } from "../ui/Accent";
import { ButtonLink } from "../ui/Button";

export function Closing({ title = <>Start with <Accent plain>one goal.</Accent></>, text = "Put in an amount and a date. You will see the monthly figure straight away, and we can talk it through from there.", href = "/plan", cta = "Plan a goal" }: { title?: ReactNode; text?: string; href?: string; cta?: string }) {
  return (
    <section className="wrap pb-[clamp(4.5rem,8vw,7rem)]">
      <div className="reveal">
        <div className="cta relative overflow-hidden rounded-[40px] px-[clamp(28px,5vw,80px)] py-[clamp(40px,6vw,88px)] text-white">
          <Image src="/images/logo-mark.png" alt="" width={335} height={335} className="pointer-events-none absolute -top-16 -right-24 size-[520px] max-w-none opacity-[0.14] brightness-0 invert motion-safe:animate-[spin_60s_linear_infinite]" />
          <div className="relative">
            <h2 className="max-w-[16ch] text-[clamp(2.375rem,5.4vw,5rem)] leading-[1.04] font-semibold tracking-[-0.042em]">{title}</h2>
            <p className="mt-6 max-w-[520px] text-xl leading-normal text-white/92">{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={href} variant="onColor">{cta}</ButtonLink>
              <ButtonLink href={site.phoneHref} variant="onColorQuiet">Call {site.phone}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
