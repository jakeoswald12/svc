import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { brand } from "@/lib/content";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-c", display: "swap" });

export const metadata: Metadata = {
  title: `${brand.fullName} · ${brand.dates}`,
  description: `${brand.tagline}. ${brand.dates}, ${brand.venue}. ${brand.admission}.`,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={figtree.variable}>{children}</div>;
}
