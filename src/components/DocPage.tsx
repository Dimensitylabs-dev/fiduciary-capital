import Link from "next/link";
import { notFound } from "next/navigation";
import content from "@/data/content.json";
import { ALL, PRODUCTS, SERVICES, href, type Entry, type Kind } from "@/lib/site";
import PageHero from "./PageHero";
import Toc from "./Toc";
import Band from "./Band";

type Item = { t: string; x: string };
type Section = { id: string; title: string; items: Item[] };
type Doc = { title: string; headline: string; intro: string[]; sections: Section[]; closing?: string; disclaimer?: string | null };
const DOCS = content as unknown as Record<string, Doc>;

const split = (s: string) => {
  const m = s.match(/^(.{3,64}?)\s*:\s+(.+)$/s);
  return m ? { b: m[1], r: m[2] } : null;
};

function Items({ items }: { items: Item[] }) {
  const out: React.ReactNode[] = [];
  let run: Item[] = [];
  const flush = (k: number) => {
    if (!run.length) return;
    const titled = run.some((i) => split(i.x));
    out.push(
      <ul key={"u" + k} className={"cards" + (titled ? "" : " plain")}>
        {run.map((i, n) => {
          const s = split(i.x);
          return <li key={n}>{s ? (<><b>{s.b}</b>{s.r}</>) : i.x}</li>;
        })}
      </ul>
    );
    run = [];
  };
  items.forEach((it, k) => {
    if (it.t === "li") { run.push(it); return; }
    flush(k);
    out.push(it.t === "h3" ? <h3 key={k}>{it.x}</h3> : <p key={k}>{it.x}</p>);
  });
  flush(999);
  return <>{out}</>;
}

export function docFor(kind: Kind, slug: string) {
  const entry = ALL.find((e) => e.kind === kind && e.slug === slug);
  const doc = DOCS[slug];
  if (!entry || !doc) return null;
  return { entry, doc };
}

export default function DocPage({ kind, slug }: { kind: Kind; slug: string }) {
  const found = docFor(kind, slug);
  if (!found) notFound();
  const { entry, doc } = found;
  const list: Entry[] = kind === "products" ? PRODUCTS : SERVICES;
  const idx = list.findIndex((e) => e.slug === slug);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];

  const useFirst = doc.intro[0] && doc.intro[0].length <= 240;
  const lead = useFirst ? doc.intro[0] : entry.short;
  const rest = useFirst ? doc.intro.slice(1) : doc.intro;
  const sections: Section[] = [
    ...(rest.length ? [{ id: "overview", title: "Overview", items: rest.map((x) => ({ t: "p", x })) }] : []),
    ...doc.sections,
  ];
  const motif = kind === "products" ? slug : undefined;

  return (
    <>
      <PageHero
        crumbs={[{ label: kind === "products" ? "Products" : "Services", href: kind === "products" ? "/#products" : "/#services" }, { label: entry.title }]}
        title={doc.headline}
        lead={lead}
        chips={entry.chips}
        motif={motif}
      />

      <div className="wrap doc">
        <Toc items={sections.map((s) => ({ id: s.id, title: s.title }))} />
        <article className="art">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="rv">
              <h2>{s.title}</h2>
              <Items items={s.items} />
            </section>
          ))}
          {doc.closing && <p className="close">{doc.closing}</p>}
          {doc.disclaimer && <p className="disc">{doc.disclaimer}</p>}
        </article>
      </div>

      <div className="wrap related">
        <div className="grid">
          <Link className="rl" href={href(prev)}><small>Previous</small><b>{prev.title}</b></Link>
          <Link className="rl nx" href={href(next)}><small>Next</small><b>{next.title}</b></Link>
        </div>
      </div>

      <Band />
    </>
  );
}
