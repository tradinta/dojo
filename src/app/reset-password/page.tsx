"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, Check, KeyRound } from "lucide-react";
import styles from "./page.module.css";

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  if (score <= 1) return { score: 1, label: "Weak", color: "#e5484d" };
  if (score === 2) return { score: 2, label: "Fair", color: "#F5A623" };
  if (score === 3) return { score: 3, label: "Good", color: "#3291ff" };
  if (score >= 4) return { score: Math.min(score, 5), label: "Strong", color: "#30a46c" };
  return { score: 0, label: "", color: "transparent" };
}

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const passwordsMatch = confirm.length > 0 && password === confirm;
  const canSubmit = password.length >= 8 && passwordsMatch;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <Link href="/" className={styles.logo}>
          <div className={styles.logoMark}><div className={styles.logoInner} /></div>
          <span>opendojo</span>
        </Link>

        {!done ? (
          <>
            <div className={styles.iconCircle}>
              <KeyRound size={24} />
            </div>
            <h1 className={styles.title}>Set a new password</h1>
            <p className={styles.subtitle}>Your new password must be at least 8 characters and different from your previous one.</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="new-password">New password</label>
                <div className={styles.inputWrapper}>
                  <input
                    id="new-password"
                    type={showPass ? "text" : "password"}
                    className={styles.input}
                    placeholder="Min 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className={styles.strengthRow}>
                    <div className={styles.strengthTrack}>
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={styles.strengthBar} style={{ background: i <= strength.score ? strength.color : "var(--bg-tertiary)" }} />
                      ))}
                    </div>
                    <span className={styles.strengthLabel} style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="confirm-password">Confirm password</label>
                <div className={styles.inputWrapper}>
                  <input
                    id="confirm-password"
                    type={showConfirm ? "text" : "password"}
                    className={`${styles.input} ${confirm.length > 0 ? (passwordsMatch ? styles.inputValid : styles.inputError) : ""}`}
                    placeholder="Repeat your new password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button type="button" className={styles.eyeBtn} onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}>
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {confirm.length > 0 && !passwordsMatch && (
                  <span className={styles.fieldError}>Passwords don&apos;t match</span>
                )}
                {passwordsMatch && (
                  <span className={styles.fieldSuccess}><Check size={12} /> Passwords match</span>
                )}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={!canSubmit || loading}>
                {loading ? <span className={styles.spinner} /> : <>Reset password <ArrowRight size={16} /></>}
              </button>
            </form>
          </>
        ) : (
          <div className={styles.successState}>
            <div className={styles.successCircle}>
              <Check size={28} />
            </div>
            <h1 className={styles.title}>Password updated</h1>
            <p className={styles.subtitle}>Your password has been reset. You can now sign in with your new password.</p>
            <Link href="/login" className={styles.submitBtn}>
              Go to sign in <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
