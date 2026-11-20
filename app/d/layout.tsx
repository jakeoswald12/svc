import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--d-font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--d-font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SVC@SXSW 2027",
  description: "Faith. Film. Music. Tech. March 19–21, 2027 at Huston-Tillotson University, Austin. Free and open to all.",
};

export default function DLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable}`}>{children}</div>;
}
