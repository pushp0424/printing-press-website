import { BadgeCheck, Brush, Contact, FileText, Gift, Image, Layers3, Mail, Printer, Sparkles } from "lucide-react";

export const site = {
  name: "Pushp Printers",
  phone: "+91 9546804052",
  email: "pushpprinters123@gmail.com",
  address: "Bangali Akhara near Machuatoli,Patna , Bihar",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919546804052"
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Quote" }
];

export const services = [
  { title: "Banners", icon: Image, text: "Premium flex, vinyl, roll-up, event, and retail signage with sharp color output." },
  { title: "Visiting Cards", icon: Contact, text: "Luxury business cards with matte, gloss, foil, spot UV, and textured finishes." },
  { title: "Wedding Cards", icon: Gift, text: "Elegant invitations, envelopes, inserts, and custom ceremonial print suites." },
  { title: "Brochures", icon: FileText, text: "Tri-folds, catalogs, menus, and corporate brochures built for polished storytelling." },
  { title: "Custom Printing", icon: Brush, text: "Packaging sleeves, labels, stationery, stickers, booklets, and bespoke requests." },
  { title: "Brand Collateral", icon: Layers3, text: "Consistent print systems for launches, campaigns, exhibitions, and daily operations." }
];

export const processSteps = ["Consultation and artwork check", "Material and finish recommendation", "Proofing with clear approval", "Precision print production", "Quality check and delivery"];
export const stats = [{ value: "18+", label: "Years in print" }, { value: "7k+", label: "Orders delivered" }, { value: "24h", label: "Rush options" }, { value: "98%", label: "Repeat clients" }];

export const gallery = [
  { title: "Retail Banner Set", category: "Banners", image_url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80", description: "Large format campaign banners for storefront visibility." },
  { title: "Gold Foil Business Cards", category: "Visiting Cards", image_url: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=1200&q=80", description: "Thick stock cards with tactile premium finishing." },
  { title: "Wedding Invitation Suite", category: "Wedding Cards", image_url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80", description: "Coordinated invitation cards, inserts, and envelopes." },
  { title: "Corporate Brochure", category: "Brochures", image_url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80", description: "Clean brochure design for product and service sales." },
  { title: "Custom Labels", category: "Custom Printing", image_url: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1200&q=80", description: "Durable product labels with accurate color matching." },
  { title: "Premium Stationery", category: "Brand Collateral", image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80", description: "Letterheads, folders, and branded office essentials." }
];

export const whyChoose = [
  { title: "Material guidance", icon: Sparkles, text: "We help clients pick paper, size, lamination, and finish based on actual use." },
  { title: "Color consistency", icon: Printer, text: "Artwork is checked before production so repeat orders stay reliable." },
  { title: "On-time delivery", icon: BadgeCheck, text: "Clear timelines, rush support, and careful packing for local dispatch." },
  { title: "Responsive support", icon: Mail, text: "Quick estimates, artwork feedback, and production updates over phone or WhatsApp." }
];
