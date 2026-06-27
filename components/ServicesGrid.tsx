import { services } from "@/lib/data";
import { FadeIn } from "./Animated";

export function ServicesGrid() {
  return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map((service, index) => { const Icon = service.icon; return <FadeIn delay={index * 0.05} key={service.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-glow"><div className="grid h-12 w-12 place-items-center rounded-md bg-ink-950 text-gold-400"><Icon size={24} /></div><h3 className="mt-5 text-xl font-black text-ink-950">{service.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p></FadeIn>; })}</div>;
}
