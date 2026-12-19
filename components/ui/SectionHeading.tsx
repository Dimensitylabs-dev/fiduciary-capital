import { Reveal, WordReveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <h2 className="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl md:text-[2.9rem]">
        <WordReveal text={title} />
        {accent && (
          <>
            {" "}
            <WordReveal text={accent} className="text-gradient italic" delay={0.15} />
          </>
        )}
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className="text-muted mt-5 text-base leading-relaxed md:text-lg">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
