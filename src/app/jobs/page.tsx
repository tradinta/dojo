import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Users, BarChart, Database, Globe } from "lucide-react";
import styles from "./page.module.css";

export default function JobsIntroPage() {
  return (
    <div className={`animate-fade-in ${styles.pageWrapper}`}>
      <div className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <div className={styles.glowBlob1} />
          <div className={styles.glowBlob2} />
        </div>
        
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.badge}>
            <Zap size={14} className="text-warning" style={{ color: "var(--warning-color)" }} />
            OpenDojo Enterprise
          </div>
          <h1 className={styles.heroTitle}>
            High-fidelity human data,<br />delivered on demand.
          </h1>
          <p className={styles.heroSubtitle}>
            Whether you're training next-generation vision models, fine-tuning autonomous systems, or just collecting unique imagery for fun, OpenDojo connects you directly with a vetted global workforce ready to source exactly what you need.
          </p>
          
          <div className={styles.heroActions}>
            <Link href="/jobs/create" className={styles.primaryBtn}>
              Launch a Campaign <ArrowRight size={16} />
            </Link>
            <Link href="/api-docs" className={styles.secondaryBtn}>
              View API Docs
            </Link>
          </div>
          
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statVal}>1.2M+</div>
              <div className={styles.statLbl}>Vetted Contributors</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statVal}>2 Hrs</div>
              <div className={styles.statLbl}>Avg. Fulfillment Time</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statVal}>99.9%</div>
              <div className={styles.statLbl}>Data Integrity Score</div>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.featuresSection}`}>
        <div className={styles.sectionHeader}>
          <h2 className="h2">Enterprise-grade tooling, built for precision.</h2>
          <p className="text-secondary">Total control over your data collection pipeline.</p>
        </div>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><ShieldCheck size={24} /></div>
            <h3 className={styles.featureTitle}>Strict Quality Control</h3>
            <p className={styles.featureDesc}>Define exact requirements. Submissions are algorithmically pre-screened for EXIF integrity, resolution, and uniqueness before human review.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><BarChart size={24} /></div>
            <h3 className={styles.featureTitle}>Granular Rate Limiting</h3>
            <p className={styles.featureDesc}>Prevent data skew by capping submissions per user or per day. Ensure diverse datasets representing a broad demographic.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Globe size={24} /></div>
            <h3 className={styles.featureTitle}>Global Geofencing</h3>
            <p className={styles.featureDesc}>Target specific regions or run worldwide campaigns. Collect localized signage, environments, or cultural nuances seamlessly.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Database size={24} /></div>
            <h3 className={styles.featureTitle}>Instant API Export</h3>
            <p className={styles.featureDesc}>Stream approved data directly into your S3 buckets or training pipelines via webhooks the second they are verified.</p>
          </div>
        </div>
      </div>
      
      <div className={`container ${styles.bottomCta}`}>
        <div className={styles.ctaCard}>
          <div className={styles.ctaContent}>
            <h2 className="h2">Ready to collect?</h2>
            <p className="text-secondary" style={{ marginTop: '8px' }}>Create your first campaign in minutes. Pay via Stripe or Crypto.</p>
          </div>
          <Link href="/jobs/create" className={styles.primaryBtnLg}>
            Start Wizard <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
