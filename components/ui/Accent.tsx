import type { ReactNode } from "react";

/** The serif, blue-to-green part of a heading. `plain` inherits the colour for use on dark panels. */
export const Accent = ({ children, plain = false, className = "" }: { children: ReactNode; plain?: boolean; className?: string }) => (
  <span className={`accent ${plain ? "" : "grad-text"} ${className}`}>{children}</span>
);
