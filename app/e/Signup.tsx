"use client";

import type { CSSProperties } from "react";
import { newsletter } from "@/lib/content";
import s from "./e.module.css";

// No backend yet: the form only prevents the default submit.
export function Signup() {
  return (
    <form className={s.signup} onSubmit={(e) => e.preventDefault()}>
      <label className={s.field}>
        <span className={s.mono}>First name</span>
        <input type="text" name="firstName" autoComplete="given-name" required />
      </label>
      <label className={s.field}>
        <span className={s.mono}>Email</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <button type="submit" className={`${s.btn} ${s.btn_black} ${s.signupBtn}`} aria-label={newsletter.cta}>
        <span className={s.btnInner}>
          <span className={s.chars} aria-hidden="true">
            {Array.from(newsletter.cta).map((c, i) => (
              <span key={i} style={{ "--index": i } as CSSProperties}>
                {c === " " ? " " : c}
              </span>
            ))}
          </span>
        </span>
      </button>
    </form>
  );
}
