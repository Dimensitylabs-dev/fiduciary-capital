import { PageIntro } from "./PageIntro";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageIntro title={title} text={`Last updated ${updated}`} />
      <article className="wrap band">
        <div className="max-w-[70ch] space-y-10">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="title-md">{s.h}</h2>
              {s.p.map((p) => <p key={p} className="mt-3 text-muted">{p}</p>)}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
