import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = { title: "Gallery", description: "Recent printing portfolio including banners, cards, brochures, and custom work." };

export default function GalleryPage() {
  return <main><section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><SectionHeader eyebrow="Gallery" title="Print work with presence" text="Browse selected banners, visiting cards, wedding invitations, brochures, labels, and branded collateral." /><div className="mt-12"><GalleryGrid /></div></div></section></main>;
}
