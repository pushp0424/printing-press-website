"use client";

import { useEffect, useState } from "react";
import { gallery } from "@/lib/data";
import type { GalleryImage } from "@/lib/supabase";
import { FadeIn } from "./Animated";

export function GalleryGrid() {
  const [items, setItems] = useState<GalleryImage[]>(gallery);

  useEffect(() => {
    fetch("/api/gallery").then((res) => res.json()).then((data) => {
      if (Array.isArray(data) && data.length) setItems(data);
    }).catch(() => setItems(gallery));
  }, []);

  return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((item, index) => <FadeIn key={(item.id || item.title) + index} delay={index * 0.05} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"><div className="aspect-[4/3] bg-cover bg-center" style={{ backgroundImage: "url(" + item.image_url + ")" }} /><div className="p-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-500">{item.category}</p><h3 className="mt-2 text-lg font-black text-ink-950">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p></div></FadeIn>)}</div>;
}
