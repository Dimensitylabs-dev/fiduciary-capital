"use client";
import { useEffect, useState } from "react";

export default function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setOn(e.target.id);
    }), { rootMargin: "-20% 0px -70% 0px" });
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  useEffect(() => {
    if (innerWidth <= 1000) document.querySelector(".toc a.on")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [on]);
  return (
    <aside className="toc" aria-label="On this page">
      <small>On this page</small>
      {items.map((i) => <a key={i.id} href={"#" + i.id} className={on === i.id ? "on" : ""}>{i.title}</a>)}
    </aside>
  );
}
