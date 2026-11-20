"use client";

import { newsletter } from "@/lib/content";
import styles from "./page.module.css";

// No backend yet: the form only prevents the default submit.
export default function Newsletter() {
  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <label className={styles.field}>
        <span>First name</span>
        <input type="text" name="firstName" autoComplete="given-name" required />
      </label>
      <label className={styles.field}>
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>{newsletter.cta}</button>
    </form>
  );
}
