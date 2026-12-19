import { PageHero } from "./PageHero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={`Last updated ${updated}`} crumbs={[{ label: title }]} />
      <article className="container-x max-w-3xl pb-24">
        {sections.map((s) => (
          <section key={s.h} className="mb-10">
            <h2 className="text-xl font-semibold">{s.h}</h2>
            <div className="prose-fc mt-3">
              {s.p.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
