import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  const classes = variant === "primary" ? "bg-gold-500 text-ink-950 hover:bg-gold-400" : "border border-white/30 bg-white/10 text-white hover:bg-white/20";
  return <Link href={href} className={"focus-ring inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-bold transition " + classes}>{children}</Link>;
}
