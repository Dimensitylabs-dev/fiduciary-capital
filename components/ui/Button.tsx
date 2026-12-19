import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export const buttonStyles = {
  primary: "btn",
  quiet: "ghost",
  onColor: "btn btn-white",
  onColorQuiet: "ghost ghost-white",
};

type Variant = keyof typeof buttonStyles;

export const Arrow = () => <ArrowRight aria-hidden className="arrow size-4.5" strokeWidth={2.2} />;

export function ButtonLink({ href, variant = "primary", className = "", children, ...rest }: { href: string; variant?: Variant; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href">) {
  const cls = `${buttonStyles[variant]} ${className}`;
  const body = <>{children}{(variant === "primary" || variant === "onColor") && <Arrow />}</>;
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return <a href={href} className={cls} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{body}</a>;
  }
  return <Link href={href} className={cls} {...rest}>{body}</Link>;
}
