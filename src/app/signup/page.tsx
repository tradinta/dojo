"use client";

import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, EyeOff, ArrowRight, ArrowLeft, Check,
  Briefcase, Zap, Globe, Shield, Users,
  Image as ImageIcon, Video, Mic, MessageSquare, Target
} from "lucide-react";
import styles from "./page.module.css";

type Step = "role" | "account" | "username";

interface FormData {
  role: "requester" | "contributor" | null;
  email: string;
  password: string;
  confirmPassword: string;
  username: string;
  displayName: string;
  country: string;
}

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

const COUNTRIES = [
  "Select country", "Afghanistan", "Argentina", "Australia", "Bangladesh", "Brazil", "Canada",
  "Chile", "China", "Colombia", "DR Congo", "Egypt", "Ethiopia", "France", "Germany",
  "Ghana", "India", "Indonesia", "Iran", "Iraq", "Italy", "Japan", "Kenya", "Malaysia",
  "Mexico", "Morocco", "Netherlands", "Nigeria", "Norway", "Pakistan", "Peru", "Philippines",
  "Poland", "Russia", "Saudi Arabia", "Senegal", "South Africa", "South Korea", "Spain",
  "Sweden", "Switzerland", "Thailand", "Tunisia", "Turkey", "UAE", "Uganda", "UK",
  "Ukraine", "USA", "Uzbekistan", "Venezuela", "Vietnam",
];

const FEATURES = [
  { icon: Shield, title: "Enterprise Grade Security", desc: "SOC2 compliant, end-to-end encrypted data pipelines." },
  { icon: Zap, title: "Instant Global Payouts", desc: "Automated settlements via Stripe & USDC in 150+ countries." },
  { icon: Users, title: "Verified Contributor Pool", desc: "Proprietary trust scoring and identity verification." },
  { icon: Globe, title: "Hyper-Local Targeting", desc: "Request data from specific cities, languages, or demographics." }
];

export default function SignupPage() {
  const [step, setStep] = useState<Step>("role");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [form, setForm] = useState<FormData>({
    role: null,
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
    displayName: "",
    country: "",
  });

  const update = (key: keyof FormData, val: string | null) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (key === "username") setUsernameAvailable(null);
  };

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);
  const passwordsMatch = form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  const checkUsername = useCallback(() => {
    if (form.username.length < 3) return;
    setTimeout(() => {
      setUsernameAvailable(!["admin", "opendojo", "test", "user"].includes(form.username.toLowerCase()));
    }, 500);
  }, [form.username]);

  const canProceedAccount = form.email.length > 0 && form.password.length >= 8 && passwordsMatch;
  const canProceedUsername = form.username.length >= 3 && form.displayName.length > 0 && form.country.length > 0 && form.country !== "Select country";

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const stepIndex = step === "role" ? 0 : step === "account" ? 1 : 2;

  return (
    <div className={styles.page}>
      {/* LEFT: FORM SIDE */}
      <div className={styles.formSide}>
        <div className={styles.formContainer}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoMark}><div className={styles.logoInner} /></div>
            <span>opendojo</span>
          </Link>

          {/* PROGRESS BAR */}
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}>
              <motion.div 
                className={styles.progressFill}
                initial={{ width: "33%" }}
                animate={{ width: step === "role" ? "33%" : step === "account" ? "66%" : "100%" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </div>
            <div className={styles.progressLabels}>
              <span className={stepIndex >= 0 ? styles.activeLabel : ""}>Role</span>
              <span className={stepIndex >= 1 ? styles.activeLabel : ""}>Account</span>
              <span className={stepIndex >= 2 ? styles.activeLabel : ""}>Profile</span>
            </div>
          </div>

          <div className={styles.formContentWrapper}>
            <AnimatePresence mode="wait">
              {/* ── STEP 1: ROLE ── */}
              {step === "role" && (
                <motion.div
                  key="role"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={styles.stepContent}
                >
                  <div className={styles.formHeader}>
                    <h1 className={styles.title}>Join Opendojo</h1>
                    <p className={styles.subtitle}>Select how you plan to use the platform. You can change this later in settings.</p>
                  </div>

                  <div className={styles.roleGrid}>
                    <button
                      className={`${styles.roleCard} ${form.role === "requester" ? styles.roleActive : ""}`}
                      onClick={() => update("role", "requester")}
                    >
                      <div className={styles.roleIconWrap}><Briefcase size={24} /></div>
                      <div className={styles.roleInfo}>
                        <h3 className={styles.roleName}>I need data</h3>
                        <p className={styles.roleDesc}>Create campaigns to collect photos, video, audio, text, or labels from global contributors.</p>
                      </div>
                      <div className={styles.roleRadio}>
                        {form.role === "requester" && <motion.div layoutId="radio" className={styles.radioInner} />}
                      </div>
                    </button>

                    <button
                      className={`${styles.roleCard} ${form.role === "contributor" ? styles.roleActive : ""}`}
                      onClick={() => update("role", "contributor")}
                    >
                      <div className={styles.roleIconWrap}><Zap size={24} /></div>
                      <div className={styles.roleInfo}>
                        <h3 className={styles.roleName}>I want to earn</h3>
                        <p className={styles.roleDesc}>Complete data collection tasks, verify submissions, and get paid instantly for approved work.</p>
                      </div>
                      <div className={styles.roleRadio}>
                        {form.role === "contributor" && <motion.div layoutId="radio" className={styles.radioInner} />}
                      </div>
                    </button>
                  </div>

                  <button
                    className={styles.submitBtn}
                    disabled={!form.role}
                    onClick={() => setStep("account")}
                  >
                    Continue to Account <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* ── STEP 2: ACCOUNT ── */}
              {step === "account" && (
                <motion.div
                  key="account"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={styles.stepContent}
                >
                  <div className={styles.formHeader}>
                    <h1 className={styles.title}>Create Account</h1>
                    <p className={styles.subtitle}>Use your email or a social provider to get started.</p>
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
                    <span className={styles.dividerText}>or</span>
                    <div className={styles.dividerLine} />
                  </div>

                  <div className={styles.form}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-email">Work Email</label>
                      <input
                        id="signup-email"
                        type="email"
                        className={styles.input}
                        placeholder="name@company.com"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        autoComplete="email"
                      />
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-password">Password</label>
                      <div className={styles.inputWrapper}>
                        <input
                          id="signup-password"
                          type={showPass ? "text" : "password"}
                          className={styles.input}
                          placeholder="Min. 8 characters"
                          value={form.password}
                          onChange={(e) => update("password", e.target.value)}
                          autoComplete="new-password"
                        />
                        <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                          {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                      {form.password.length > 0 && (
                        <div className={styles.strengthRow}>
                          <div className={styles.strengthTrack}>
                            {[1, 2, 3, 4, 5].map(i => (
                              <div
                                key={i}
                                className={styles.strengthBar}
                                style={{ 
                                  background: i <= strength.score ? strength.color : "var(--border-color)",
                                  boxShadow: i <= strength.score ? `0 0 8px ${strength.color}40` : "none"
                                }}
                              />
                            ))}
                          </div>
                          <span className={styles.strengthLabel} style={{ color: strength.color }}>{strength.label}</span>
                        </div>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-confirm">Confirm Password</label>
                      <div className={styles.inputWrapper}>
                        <input
                          id="signup-confirm"
                          type={showConfirm ? "text" : "password"}
                          className={`${styles.input} ${form.confirmPassword.length > 0 ? (passwordsMatch ? styles.inputValid : styles.inputError) : ""}`}
                          placeholder="Repeat password"
                          value={form.confirmPassword}
                          onChange={(e) => update("confirmPassword", e.target.value)}
                          autoComplete="new-password"
                        />
                      </div>
                      <div className={styles.validationText}>
                        {form.confirmPassword.length > 0 && !passwordsMatch && (
                          <span className={styles.fieldError}>Passwords do not match</span>
                        )}
                        {passwordsMatch && (
                          <span className={styles.fieldSuccess}><Check size={14} /> Passwords match</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className={styles.btnRow}>
                    <button className={styles.backBtn} onClick={() => setStep("role")}>
                      <ArrowLeft size={16} /> Back
                    </button>
                    <button className={styles.submitBtn} disabled={!canProceedAccount} onClick={() => setStep("username")}>
                      Continue <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ── STEP 3: PROFILE ── */}
              {step === "username" && (
                <motion.div
                  key="username"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={styles.stepContent}
                >
                  <div className={styles.formHeader}>
                    <h1 className={styles.title}>Complete Profile</h1>
                    <p className={styles.subtitle}>Choose your public identity and location.</p>
                  </div>

                  <div className={styles.form}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-username">Username</label>
                      <div className={styles.inputWrapper}>
                        <input
                          id="signup-username"
                          type="text"
                          className={`${styles.input} ${usernameAvailable === true ? styles.inputValid : usernameAvailable === false ? styles.inputError : ""}`}
                          placeholder="e.g. data_hunter"
                          value={form.username}
                          onChange={(e) => update("username", e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                          onBlur={checkUsername}
                          autoComplete="username"
                        />
                        {usernameAvailable !== null && (
                          <span className={`${styles.availBadge} ${usernameAvailable ? styles.availYes : styles.availNo}`}>
                            {usernameAvailable ? <Check size={16} /> : "✕"}
                          </span>
                        )}
                      </div>
                      <div className={styles.validationText}>
                        {usernameAvailable === false && <span className={styles.fieldError}>Username is already taken</span>}
                        {usernameAvailable === true && <span className={styles.fieldSuccess}><Check size={14} /> Available</span>}
                        {usernameAvailable === null && <span className={styles.fieldHint}>Only letters, numbers, underscores (min 3 chars)</span>}
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-displayname">Display Name</label>
                      <input
                        id="signup-displayname"
                        type="text"
                        className={styles.input}
                        placeholder="John Doe"
                        value={form.displayName}
                        onChange={(e) => update("displayName", e.target.value)}
                      />
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="signup-country">Location</label>
                      <div className={styles.selectWrapper}>
                        <select
                          id="signup-country"
                          className={styles.select}
                          value={form.country}
                          onChange={(e) => update("country", e.target.value)}
                        >
                          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className={styles.btnRow}>
                    <button className={styles.backBtn} onClick={() => setStep("account")}>
                      <ArrowLeft size={16} /> Back
                    </button>
                    <button className={styles.submitBtn} disabled={!canProceedUsername || loading} onClick={handleSubmit}>
                      {loading ? <span className={styles.spinner} /> : <>Create Account <ArrowRight size={16} /></>}
                    </button>
                  </div>

                  <p className={styles.termsText}>
                    By registering, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className={styles.footerText}>
            Already have an account? <Link href="/login" className={styles.footerLink}>Sign in</Link>
          </p>
        </div>
      </div>

      {/* RIGHT: PREMIUM INFO SIDE */}
      <div className={styles.infoSide}>
        <div className={styles.meshBg} />
        <div className={styles.noiseOverlay} />
        <div className={styles.glowOverlay} />
        
        <div className={styles.infoContent}>
          <motion.div 
            className={styles.glassCard}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className={styles.infoTitle}>The world's data collection engine.</h2>
            <p className={styles.infoDesc}>Opendojo connects AI researchers, brands, and builders with a global workforce to collect high-fidelity, real-world data at scale.</p>
            
            <div className={styles.featureList}>
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div 
                    key={f.title}
                    className={styles.featureItem}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  >
                    <div className={styles.featureIconWrap}><Icon size={20} /></div>
                    <div className={styles.featureText}>
                      <h4 className={styles.featureTitle}>{f.title}</h4>
                      <p className={styles.featureDesc}>{f.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className={styles.modalityStrip}>
              <span className={styles.modalityLabel}>Supported Modalities:</span>
              <div className={styles.modalityIcons}>
                <div className={styles.modalityChip}><ImageIcon size={14} /> Photos</div>
                <div className={styles.modalityChip}><Video size={14} /> Video</div>
                <div className={styles.modalityChip}><Mic size={14} /> Audio</div>
                <div className={styles.modalityChip}><MessageSquare size={14} /> Text</div>
                <div className={styles.modalityChip}><Target size={14} /> Labels</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
