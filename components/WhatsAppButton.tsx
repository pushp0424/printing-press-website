import { MessageCircle } from "lucide-react";
import { site } from "@/lib/data";

export function WhatsAppButton() {
  return <a aria-label="Chat on WhatsApp" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105"><MessageCircle size={28} /></a>;
}
