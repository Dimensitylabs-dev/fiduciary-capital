import Link from "next/link";
import Motif from "./Motif";

export default function PageHero({ crumbs, title, lead, chips, motif }: {
  crumbs: { label: string; href?: string }[]; title: string; lead?: string; chips?: string[]; motif?: string;
}) {
  return (
    <div className="hero">
      {motif && <Motif id={motif} className="hero-motif" />}
      <div className="wrap phero">
        <div className="crumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>/ {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>
          ))}
        </div>
        <h1>{title}</h1>
        {lead && <p className="lead" style={{ marginTop: 22 }}>{lead}</p>}
        {chips && (
          <div className="chips">{chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
        )}
      </div>
    </div>
  );
}
