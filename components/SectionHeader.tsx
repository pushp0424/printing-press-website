export function SectionHeader({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-500">{eyebrow}</p><h2 className={(light ? "text-white" : "text-ink-950") + " mt-3 text-3xl font-black sm:text-4xl"}>{title}</h2>{text ? <p className={(light ? "text-white/70" : "text-slate-600") + " mt-4 text-base leading-7"}>{text}</p> : null}</div>;
}
