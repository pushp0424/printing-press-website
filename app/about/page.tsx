import type { Metadata } from "next";
import { FadeIn } from "@/components/Animated";
import { SectionHeader } from "@/components/SectionHeader";
import { stats } from "@/lib/data";

export const metadata: Metadata = { title: "About", description: "Learn about our premium printing press studio and production standards." };

export default function AboutPage() {
  return <main><section className="bg-white px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center"><FadeIn><p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-500">About Us</p><h1 className="mt-4 text-5xl font-black text-ink-950">A modern press built around craft, clarity, and dependable service.</h1><p className="mt-6 text-lg leading-8 text-slate-600">Royal Press Studio combines practical print engineering with premium finishing. We help businesses, families, event teams, and agencies choose the right materials, manage artwork, and deliver sharp printed pieces that feel considered from first touch.</p></FadeIn><FadeIn delay={0.12}><div className="aspect-[4/3] rounded-lg bg-cover bg-center shadow-glow" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80)" }} /></FadeIn></div></section><section className="bg-ink-950 px-4 py-20 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><SectionHeader eyebrow="Proof" title="Trusted for repeat print work" text="Experience, consistency, and responsive production support for orders large and small." light /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map((stat) => <div className="rounded-lg border border-white/10 bg-white/10 p-6" key={stat.label}><p className="text-4xl font-black text-gold-400">{stat.value}</p><p className="mt-2 text-sm font-semibold text-white/75">{stat.label}</p></div>)}</div></div></section></main>;
}
