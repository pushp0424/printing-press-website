"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { services } from "@/lib/data";

export function QuoteForm({ source = "quote" }: { source?: "quote" | "contact" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const res = await fetch(source === "quote" ? "/api/quote" : "/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source }) });
    if (res.ok) { setStatus("success"); setMessage("Thanks. Your request has been received and our team will respond shortly."); event.currentTarget.reset(); }
    else { const body = await res.json().catch(() => ({})); setStatus("error"); setMessage(body.error || "Something went wrong. Please try again."); }
  }

  return <form onSubmit={submit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2"><span className="label">Name</span><input required name="name" className="input" placeholder="Your name" /></label><label className="grid gap-2"><span className="label">Email</span><input required type="email" name="email" className="input" placeholder="you@example.com" /></label><label className="grid gap-2"><span className="label">Phone</span><input name="phone" className="input" placeholder="Phone number" /></label><label className="grid gap-2"><span className="label">Company</span><input name="company" className="input" placeholder="Business name" /></label><label className="grid gap-2"><span className="label">Service</span><select required name="service" className="input"><option value="">Select service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label className="grid gap-2"><span className="label">Quantity</span><input name="quantity" className="input" placeholder="Example: 500 pieces" /></label><label className="grid gap-2 sm:col-span-2"><span className="label">Budget</span><input name="budget" className="input" placeholder="Optional budget range" /></label></div><label className="grid gap-2"><span className="label">Project details</span><textarea required name="message" rows={5} className="input" placeholder="Tell us size, material, deadline, and finishing preferences." /></label><button disabled={status === "loading"} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-ink-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-60"><Send size={18} />{status === "loading" ? "Sending..." : "Send Request"}</button>{message ? <p className={(status === "success" ? "text-emerald-700" : "text-red-600") + " text-sm font-semibold"}>{message}</p> : null}</form>;
}
