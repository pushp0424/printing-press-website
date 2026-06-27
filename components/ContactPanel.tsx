import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";

export function ContactPanel() {
  const items = [{ icon: Phone, label: "Phone", value: site.phone }, { icon: Mail, label: "Email", value: site.email }, { icon: MapPin, label: "Studio", value: site.address }];
  return <div className="grid gap-4">{items.map((item) => { const Icon = item.icon; return <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><Icon className="text-gold-500" /><p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-500">{item.label}</p><p className="mt-2 text-lg font-black text-ink-950">{item.value}</p></div>; })}</div>;
}
