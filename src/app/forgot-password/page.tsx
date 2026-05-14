"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, Check } from "lucide-react";
import styles from "./page.module.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <Link href="/" className={styles.logo}>
          <div className={styles.logoMark}><div className={styles.logoInner} /></div>
          <span>opendojo</span>
        </Link>

        {!sent ? (
          <>
            <div className={styles.iconCircle}>
              <Mail size={24} />
            </div>
            <h1 className={styles.title}>Reset your password</h1>
            <p className={styles.subtitle}>Enter the email you signed up with. We&apos;ll send a reset link.</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="reset-email">Email address</label>
                <input
                  id="reset-email"
                  type="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <button type="submit" className={styles.submitBtn} disabled={loading || !email}>
                {loading ? <span className={styles.spinner} /> : <>Send reset link <ArrowRight size={16} /></>}
              </button>
            </form>
          </>
        ) : (
          <div className={styles.successState}>
            <div className={styles.successCircle}>
              <Check size={28} />
            </div>
            <h1 className={styles.title}>Check your inbox</h1>
            <p className={styles.subtitle}>
              We sent a password reset link to <strong>{email}</strong>. It expires in 15 minutes.
            </p>
            <p className={styles.hint}>Didn&apos;t get it? Check spam, or <button className={styles.resendBtn} onClick={() => setSent(false)}>try again</button>.</p>
          </div>
        )}

        <Link href="/login" className={styles.backLink}>
          <ArrowLeft size={14} /> Back to sign in
        </Link>
      </div>
    </div>
  );
}
