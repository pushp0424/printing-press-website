import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = { title: "Contact", description: "Contact Royal Press Studio for premium printing support and quotes." };

export default function ContactPage() {
  return <main className="bg-slate-50"><section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-500">Contact</p><h1 className="mt-4 text-5xl font-black text-ink-950">Tell us what you need printed.</h1><p className="mt-5 text-lg leading-8 text-slate-600">Share your quantity, size, deadline, and artwork status. We will respond with guidance and next steps.</p><div className="mt-8"><ContactPanel /></div></div><QuoteForm source="contact" /></div></section></main>;
}
