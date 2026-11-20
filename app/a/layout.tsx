import type { Metadata } from "next";
import { Gilda_Display, Hanken_Grotesk, Syncopate } from "next/font/google";

const display = Gilda_Display({ weight: "400", subsets: ["latin"], variable: "--a-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--a-body", display: "swap" });
const tag = Syncopate({ weight: ["400", "700"], subsets: ["latin"], variable: "--a-tag", display: "swap" });

export const metadata: Metadata = {
  title: "SVC@SXSW 2027",
  description: "Faith. Film. Music. Tech. March 19–21, 2027 at Huston-Tillotson University, Austin. Free and open to all.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable} ${tag.variable}`}>{children}</div>;
}
