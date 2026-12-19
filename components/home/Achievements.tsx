import { achievements } from "@/lib/content";

export function Achievements() {
  return (
    <ol className="reveal-2 border-b border-line">
      {achievements.map((a) => (
        <li key={a.title} className="hover-row group flex flex-wrap items-baseline gap-x-10 gap-y-2 py-6.5">
          <p className="grad-text flex-[1_1_300px] text-[clamp(2.375rem,4.6vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.04em] transition-transform duration-600 ease-out-soft group-hover:translate-x-2">{a.mark}</p>
          <div className="flex-[1.25_1_300px]"><h3 className="title-md">{a.title}</h3><p className="mt-1.5 text-muted">{a.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
