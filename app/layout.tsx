import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://royalpress.example"),
  title: { default: site.name + " | Premium Printing Press", template: "%s | " + site.name },
  description: "Modern printing press for banners, visiting cards, wedding cards, brochures, and custom printing services.",
  keywords: ["printing press", "banners", "visiting cards", "wedding cards", "brochures", "custom printing"],
  openGraph: { title: site.name, description: "Premium printing services with fast quotes and refined finishes.", type: "website" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={inter.variable + " font-sans antialiased"}><Navbar />{children}<Footer /><WhatsAppButton /></body></html>;
}
