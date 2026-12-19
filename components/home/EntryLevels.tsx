import Link from "next/link";
import { entryLevels } from "@/lib/content";

/** Entry amounts span ₹5,000 to ₹1 crore, so bar length uses a log scale and the amount is always printed. */
const width = (n: number) => 12 + (88 * Math.log10(n / 5000)) / Math.log10(10000000 / 5000);

export function EntryLevels() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] text-left">
        <caption className="sr-only">Entry level, flexibility and typical investor for mutual funds, SIF, PMS and AIF</caption>
        <thead className="text-muted"><tr className="border-b border-line"><th className="w-[18%] py-3 font-normal">Product</th><th className="w-[34%] py-3 font-normal">Entry from</th><th className="py-3 font-normal">Flexibility</th><th className="py-3 font-normal">Usually suits</th></tr></thead>
        <tbody>
          {entryLevels.map((e) => (
            <tr key={e.name} className="border-b border-line">
              <th scope="row" className="py-5 font-medium"><Link href={e.href} className="text-link">{e.name}</Link></th>
              <td className="py-5 pr-10"><span className="figure text-xl">{e.entryText}</span><span aria-hidden className="rule-in mt-2 block h-1.5 rounded-full bg-[linear-gradient(90deg,#0078bc,#1f9d62)]" style={{ width: `${width(e.entry)}%` }} /></td>
              <td className="py-5 pr-4 text-muted">{e.flexibility}</td>
              <td className="py-5 text-muted">{e.investor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
