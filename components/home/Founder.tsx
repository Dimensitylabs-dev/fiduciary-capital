import Image from "next/image";
import { site } from "@/lib/site";

export function FounderPhoto({ priority = false }: { priority?: boolean }) {
  return (
    <div className="unveil relative mr-6 mb-6 w-fit">
      <div className="float relative">
        <span aria-hidden className="absolute inset-0 translate-x-6 translate-y-6 rounded-[36px] bg-[linear-gradient(135deg,var(--mint-strong),var(--glow))]" />
        <Image src="/images/founder.jpg" alt={`${site.founder}, founder of ${site.name}`} width={270} height={374} preload={priority} className="relative aspect-[320/440] w-[320px] max-w-full rounded-[36px] object-cover" />
      </div>
    </div>
  );
}
