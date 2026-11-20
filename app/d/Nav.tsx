"use client";

import { useEffect, useState } from "react";
import SvcLogo from "@/app/_shared/SvcLogo";
import { brand, links, nav } from "@/lib/content";
import s from "./d.module.css";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={s.navWrap}>
      <div className={s.nav}>
        <a href="#top" className={s.logoLink} aria-label={brand.fullName}>
          <SvcLogo height={24} variant="mono" />
        </a>
        <nav className={s.navLinks} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className={s.navCtas}>
          <a className={`${s.pill} ${s.pillDark}`} href={links.give}>
            Give
          </a>
          <button
            type="button"
            className={s.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="d-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open} />
          </button>
        </div>
      </div>
      <div id="d-menu" className={s.menu} data-open={open} hidden={!open}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a href="#next-steps" onClick={() => setOpen(false)}>
          Next steps
        </a>
        <a href={links.partner}>Partner</a>
      </div>
    </header>
  );
}
