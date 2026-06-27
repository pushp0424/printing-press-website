"use client";

import { ImagePlus, Lock, RefreshCw, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { GalleryImage, Inquiry } from "@/lib/supabase";

export function AdminDashboard() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [error, setError] = useState("");
  const stats = useMemo(() => ({ total: inquiries.length, newCount: inquiries.filter((i) => i.status === "new").length, gallery: images.length }), [inquiries, images]);

  async function load(code = passcode) {
    setError("");
    const headers = { "x-admin-passcode": code };
    const [inq, gal] = await Promise.all([fetch("/api/inquiries", { headers }), fetch("/api/gallery", { headers })]);
    if (!inq.ok || !gal.ok) { setError("Invalid passcode or Supabase is not configured."); return; }
    setInquiries(await inq.json());
    setImages(await gal.json());
    setUnlocked(true);
  }

  async function login(event: FormEvent<HTMLFormElement>) { event.preventDefault(); await load(passcode); }
  async function updateStatus(id: string, status: string) { await fetch("/api/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-passcode": passcode }, body: JSON.stringify({ id, status }) }); await load(); }
  async function deleteImage(id: string) { await fetch("/api/gallery", { method: "DELETE", headers: { "Content-Type": "application/json", "x-admin-passcode": passcode }, body: JSON.stringify({ id }) }); await load(); }
  async function addImage(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const form = event.currentTarget; const data = Object.fromEntries(new FormData(form).entries()); await fetch("/api/gallery", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-passcode": passcode }, body: JSON.stringify(data) }); form.reset(); await load(); }
  useEffect(() => { const stored = window.localStorage.getItem("admin-passcode"); if (stored) { setPasscode(stored); load(stored); } }, []);
  useEffect(() => { if (unlocked) window.localStorage.setItem("admin-passcode", passcode); }, [unlocked, passcode]);

  if (!unlocked) return <section className="mx-auto max-w-md px-4 py-20"><form onSubmit={login} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-md bg-ink-950 text-gold-400"><Lock /></div><h1 className="mt-5 text-3xl font-black text-ink-950">Admin Dashboard</h1><p className="mt-3 text-sm text-slate-600">Enter the admin passcode to manage inquiries and gallery items.</p><input type="password" value={passcode} onChange={(e) => setPasscode(e.target.value)} className="input mt-5" placeholder="Passcode" /><button className="mt-4 w-full rounded-md bg-gold-500 px-5 py-3 text-sm font-bold text-ink-950">Open Dashboard</button>{error ? <p className="mt-3 text-sm font-semibold text-red-600">{error}</p> : null}</form></section>;

  return <section className="bg-slate-50 px-4 py-10 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-500">Studio Control</p><h1 className="mt-2 text-4xl font-black text-ink-950">Admin Dashboard</h1></div><button onClick={() => load()} className="inline-flex items-center gap-2 rounded-md bg-ink-950 px-4 py-3 text-sm font-bold text-white"><RefreshCw size={18} />Refresh</button></div><div className="mt-8 grid gap-4 md:grid-cols-3">{[{ label: "Total inquiries", value: stats.total }, { label: "New inquiries", value: stats.newCount }, { label: "Gallery items", value: stats.gallery }].map((item) => <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm font-bold text-slate-500">{item.label}</p><p className="mt-2 text-4xl font-black text-ink-950">{item.value}</p></div>)}</div><div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]"><div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-xl font-black text-ink-950">Inquiries</h2><div className="mt-5 grid gap-4">{inquiries.map((inq) => <div key={inq.id} className="rounded-md border border-slate-200 p-4"><div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between"><div><p className="font-black text-ink-950">{inq.name} <span className="font-medium text-slate-500">({inq.service})</span></p><p className="mt-1 text-sm text-slate-600">{inq.email} | {inq.phone || "No phone"}</p><p className="mt-3 text-sm leading-6 text-slate-700">{inq.message}</p></div><select value={inq.status || "new"} onChange={(e) => inq.id && updateStatus(inq.id, e.target.value)} className="input max-w-40"><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="closed">Closed</option></select></div></div>)}</div></div><div className="grid gap-6"><form onSubmit={addImage} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 text-xl font-black text-ink-950"><ImagePlus />Add Gallery Image</h2><div className="mt-5 grid gap-3"><input required name="title" className="input" placeholder="Title" /><input required name="category" className="input" placeholder="Category" /><input required name="image_url" className="input" placeholder="Image URL" /><textarea name="description" className="input" rows={3} placeholder="Description" /><button className="rounded-md bg-gold-500 px-5 py-3 text-sm font-bold text-ink-950">Add Image</button></div></form><div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-xl font-black text-ink-950">Gallery</h2><div className="mt-5 grid gap-3">{images.map((img) => <div key={img.id} className="flex items-center gap-3 rounded-md border border-slate-200 p-3"><div className="h-14 w-14 rounded-md bg-cover bg-center" style={{ backgroundImage: "url(" + img.image_url + ")" }} /><div className="min-w-0 flex-1"><p className="truncate font-bold text-ink-950">{img.title}</p><p className="text-xs text-slate-500">{img.category}</p></div><button aria-label="Delete image" onClick={() => img.id && deleteImage(img.id)} className="rounded-md p-2 text-red-600 hover:bg-red-50"><Trash2 size={18} /></button></div>)}</div></div></div></div></div></section>;
}
