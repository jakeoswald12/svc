"use client";

import { newsletter } from "@/lib/content";
import s from "./c.module.css";

export default function Signup() {
  return (
    <form className={s.form} onSubmit={(e) => e.preventDefault()}>
      <label>
        <span>First name</span>
        <input type="text" name="firstName" autoComplete="given-name" required />
      </label>
      <label>
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <button type="submit" className={`${s.pill} ${s.pillCream}`}>{newsletter.cta}</button>
    </form>
  );
}
