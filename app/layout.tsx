import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SVC@SXSW 2027",
  description: "March 19–21, 2027 · Huston-Tillotson University, Austin · Free and open to all",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
