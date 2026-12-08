// The existing Sunday SVC logo: the two-piece mark plus "SVC". Use this as-is in every version.
// Geometry is copied from sundaysvc.com. You may size it and choose a variant; do not redraw it.
import { Archivo } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], weight: ["800"], display: "swap" });

type Props = {
  height?: number | string;      // overall height (font-size of the letters), default 28px
  variant?: "color" | "mono";    // color: teal + yellow mark. mono: mark and text in currentColor.
  showText?: boolean;            // false = mark only
  className?: string;
  mainColor?: string;            // override the teal piece, e.g. a darker teal on teal backgrounds
};

export function SvcMark({ variant = "color", size = "1em", mainColor }: { variant?: "color" | "mono"; size?: number | string; mainColor?: string }) {
  const main = variant === "color" ? mainColor ?? "#08babc" : "currentColor";
  const accent = variant === "color" ? "#ffdf09" : "currentColor";
  return (
    <svg viewBox="0 0 310 333" aria-hidden="true" style={{ height: size, width: "auto", flexShrink: 0 }}>
      <polygon points="0,145 310,0 310,189 0,333" fill={main} />
      <polygon points="155,262 310,189 310,333 155,333" fill={accent} opacity={variant === "mono" ? 0.55 : 1} />
    </svg>
  );
}

export default function SvcLogo({ height = 28, variant = "color", showText = true, className, mainColor }: Props) {
  return (
    <span
      className={[archivo.className, className].filter(Boolean).join(" ")}
      style={{ display: "inline-flex", alignItems: "center", gap: "0.36em", fontWeight: 800, fontSize: height, lineHeight: 1, letterSpacing: 0 }}
      aria-label="SVC"
      role="img"
    >
      <SvcMark variant={variant} size="0.97em" mainColor={mainColor} />
      {showText && <span aria-hidden="true">SVC</span>}
    </span>
  );
}
