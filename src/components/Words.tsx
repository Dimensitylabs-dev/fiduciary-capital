import type { ReactNode } from "react";

/* Per-word spans so a heading can rise in word by word (see .word in globals.css). */
export function Words({ text, start = 0 }: { text: string; start?: number }): ReactNode {
  const words = text.split(/\s+/).filter(Boolean);
  return words.map((w, i) => (
    <span key={i}>
      <span className="word"><span style={{ ["--i" as string]: start + i }}>{w}</span></span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}
