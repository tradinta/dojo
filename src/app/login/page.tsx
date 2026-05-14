"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, Fingerprint, Users, Zap, Activity, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./page.module.css";

const STATS = [
  { value: "1.2M+", label: "Global Contributors", icon: Users },
  { value: "50M+", label: "Verified Data Points", icon: Activity },
  { value: "$2.4M", label: "Paid to Contributors", icon: Zap },
  { value: "150+", label: "Active Regions", icon: MapPin },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className={styles.page}>
      {/* LEFT: FORM */}
      <div className={styles.formSide}>
        <div className={styles.formContainer}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoMark}><div className={styles.logoInner} /></div>
            <span>opendojo</span>
          </Link>

          <div className={styles.formHeader}>
            <h1 className={styles.title}>Welcome back</h1>
            <p className={styles.subtitle}>Enter your details to access your workspace.</p>
          </div>

          <div className={styles.socialRow}>
            <button className={styles.socialBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
            <button className={styles.socialBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              Twitter
            </button>
          </div>

          <div className={styles.dividerRow}>
            <div className={styles.dividerLine} />
            <span className={styles.dividerText}>or continue with</span>
            <div className={styles.dividerLine} />
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                className={styles.input}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label className={styles.label} htmlFor="login-password">Password</label>
                <Link href="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
              </div>
              <div className={styles.inputWrapper}>
                <input
                  id="login-password"
                  type={showPass ? "text" : "password"}
                  className={styles.input}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPass(!showPass)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? <span className={styles.spinner} /> : <>Sign In <ArrowRight size={16} /></>}
            </button>
          </form>

          <button className={styles.passkeyBtn}>
            <Fingerprint size={16} />
            Sign in with Passkey
          </button>

          <p className={styles.footerText}>
            New to Opendojo? <Link href="/signup" className={styles.footerLink}>Create an account</Link>
          </p>
        </div>
      </div>

      {/* RIGHT: PREMIUM STATS SIDE */}
      <div className={styles.statsSide}>
        <div className={styles.meshBg} />
        <div className={styles.noiseOverlay} />
        <div className={styles.glowOverlay} />
        
        <div className={styles.statsContent}>
          <motion.div 
            className={styles.glassCard}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className={styles.statsHeader}>
              <div className={styles.pulseDot} />
              <span>Platform Activity — Live</span>
            </div>

            <div className={styles.statsGrid}>
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div 
                    key={s.label} 
                    className={styles.statBox}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                  >
                    <div className={styles.statIconWrap}><Icon size={16} /></div>
                    <div className={styles.statInfo}>
                      <span className={styles.statValue}>{s.value}</span>
                      <span className={styles.statLabel}>{s.label}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div 
              className={styles.testimonial}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className={styles.testimonialQuote}>
                &quot;The fidelity of data collected through Opendojo has completely transformed our computer vision training pipeline. It&apos;s fast, global, and incredibly high quality.&quot;
              </div>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>SJ</div>
                <div className={styles.testimonialMeta}>
                  <div className={styles.testimonialName}>Dr. Sarah Jenkins</div>
                  <div className={styles.testimonialRole}>Lead ML Engineer, Nexus AI</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
