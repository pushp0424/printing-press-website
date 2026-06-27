import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = { title: "Quote Request", description: "Request a fast quote for banners, visiting cards, wedding cards, brochures, and custom printing." };

export default function QuotePage() {
  return <main className="bg-slate-50"><section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-500">Quote Request</p><h1 className="mt-4 text-5xl font-black text-ink-950">Get a precise print estimate.</h1><p className="mt-5 text-lg leading-8 text-slate-600">The more detail you share, the sharper our quote can be. Add quantity, size, material, finish, deadline, and whether artwork is ready.</p><div className="mt-8 rounded-lg bg-ink-950 p-6 text-white"><p className="font-black text-gold-400">Need rush support?</p><p className="mt-2 text-sm leading-6 text-white/75">Mention your deadline in the project details and we will recommend the fastest realistic production option.</p></div></div><QuoteForm source="quote" /></div></section></main>;
}
