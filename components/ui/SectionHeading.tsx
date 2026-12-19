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
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal>
        <span className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</span>
      </Reveal>
      <h2 className="display mt-5 text-4xl leading-[0.98] sm:text-5xl md:text-[3.6rem]">
        <WordReveal text={title} />
        {accent && (
          <>
            {" "}
            <WordReveal text={accent} className="text-brand-500" delay={0.12} />
          </>
        )}
      </h2>
      {text && (
        <Reveal delay={0.12}>
          <p className="text-muted mt-5 text-base leading-relaxed md:text-lg">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
