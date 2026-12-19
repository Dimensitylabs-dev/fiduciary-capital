import { products } from "@/lib/content";
import { Icon } from "../ui/Icon";

/** Decorative strip of product names; the full list with links follows further down the page. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden>
      <div>{[...products, ...products].map((p, i) => <span key={i} className="chip"><Icon name={p.icon} className="size-5.5 text-leaf" />{p.title}</span>)}</div>
    </div>
  );
}
