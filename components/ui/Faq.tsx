import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <div className="border-t border-line">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="faq">
          <summary>{f.q}<span aria-hidden className="plus"><Plus className="size-4" strokeWidth={2.2} /></span></summary>
          <p className="mt-3.5 max-w-[56ch] text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
