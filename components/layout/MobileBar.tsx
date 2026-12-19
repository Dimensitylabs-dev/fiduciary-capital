import Link from "next/link";
import { ChartNoAxesCombined, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SocialIcon } from "./Social";

export function MobileBar() {
  const item = "flex min-h-14 flex-1 items-center justify-center gap-2 text-[0.95rem] font-medium";
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] flex border-t border-line bg-raised pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={site.phoneHref} className={item}><Phone aria-hidden className="size-4.5 text-brand" /> Call</a>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} border-l border-line`}><SocialIcon name="whatsapp" className="size-4.5 text-leaf" /> WhatsApp</a>
      <Link href="/plan" className={`${item} bg-(image:--fill-gradient) text-white`}><ChartNoAxesCombined aria-hidden className="size-4.5" /> Plan a goal</Link>
    </div>
  );
}
