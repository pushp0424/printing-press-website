import type { Metadata } from "next";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = { title: "Printing Services", description: "Banners, visiting cards, wedding cards, brochures, and custom printing services." };

export default function ServicesPage() {
  return <main className="bg-slate-50"><section className="bg-ink-950 px-4 py-20 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-400">Services</p><h1 className="mt-4 max-w-3xl text-5xl font-black">Print solutions for launches, celebrations, offices, and retail spaces.</h1></div></section><section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><ServicesGrid /></div></section><section className="bg-white px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><SectionHeader eyebrow="Process" title="From file check to final delivery" /><div className="mt-10 grid gap-4 md:grid-cols-5">{processSteps.map((step, index) => <div key={step} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><p className="text-3xl font-black text-gold-500">0{index + 1}</p><p className="mt-3 text-sm font-bold text-ink-950">{step}</p></div>)}</div></div></section></main>;
}
