"use client";

import { Menu, Printer, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, site } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/95 text-white backdrop-blur"><nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><Link href="/" className="focus-ring flex items-center gap-3 rounded-md"><span className="grid h-10 w-10 place-items-center rounded-md bg-gold-500 text-ink-950"><Printer size={22} /></span><span className="text-lg font-black tracking-wide">{site.name}</span></Link><div className="hidden items-center gap-1 lg:flex">{navItems.map((item) => <Link key={item.href} href={item.href} className={(pathname === item.href ? "bg-white text-ink-950" : "text-white/80 hover:bg-white/10 hover:text-white") + " focus-ring rounded-md px-3 py-2 text-sm font-semibold transition"}>{item.label}</Link>)}</div><Link href="/quote" className="focus-ring hidden rounded-md bg-gold-500 px-4 py-2 text-sm font-bold text-ink-950 transition hover:bg-gold-400 lg:inline-flex">Request Quote</Link><button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="focus-ring rounded-md p-2 lg:hidden">{open ? <X /> : <Menu />}</button></nav>{open ? <div className="border-t border-white/10 bg-ink-900 px-4 py-4 lg:hidden"><div className="mx-auto grid max-w-7xl gap-2">{navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-semibold text-white/85 hover:bg-white/10">{item.label}</Link>)}</div></div> : null}</header>;
}
