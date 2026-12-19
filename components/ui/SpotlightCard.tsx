import type { ReactNode } from "react";

/** Open layout block. Hierarchy comes from type and space, not a boxed card. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`group relative border-t border-line pt-6 transition-colors duration-500 hover:border-brand-400 ${className}`}>
      <div className="relative h-full">{children}</div>
    </div>
  );
}
