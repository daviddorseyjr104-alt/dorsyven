import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";

type Props = { href: string; children: ReactNode; variant?: "primary" | "ghost"; size?: "sm" | "md"; className?: string };
export function Button({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  return (
    <Link href={href} className={`btn btn--${variant}${size === "sm" ? " btn--sm" : ""} ${className}`.trim()}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`.trim()}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
