"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  ArrowLeft, Activity, Users, Globe, Target, ShieldCheck, Settings, Download
} from "lucide-react";
import styles from "./page.module.css";

export default function CampaignAnalyticsDashboard() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : "COL-901";

  return (
    <div className={`animate-fade-in ${styles.dashboardPage}`}>
      
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard/campaigns" className={styles.backLink}>
            <ArrowLeft size={16} /> Global Campaigns
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Dashboard interiors of modern cars</h1>
            <span className={styles.badgeId}>{id}</span>
            <span className={styles.badgeActive}>Executing</span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <Link href={`/dashboard/collection/${id}`} className={styles.secondaryBtn}>Open Review Studio</Link>
          <Link href={`/dashboard/campaigns/${id}/manager`} className={styles.primaryBtn}><Settings size={14}/> Manager Console</Link>
        </div>
      </div>

      <div className={styles.mainGrid}>
        
        {/* Completion Gauge Card */}
        <div className={`${styles.card} ${styles.gaugeCard}`}>
          <h3 className={styles.cardTitle}>Fulfillment Progress</h3>
          <div className={styles.gaugeWrapper}>
            <svg viewBox="0 0 100 50" className={styles.gaugeSvg}>
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="var(--bg-tertiary)" strokeWidth="12" strokeLinecap="round" />
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="var(--text-primary)" strokeWidth="12" strokeLinecap="round" strokeDasharray="125" strokeDashoffset="18" />
            </svg>
            <div className={styles.gaugeText}>
              <div className={styles.gaugePct}>85%</div>
              <div className={styles.gaugeSub}>850 / 1000 items</div>
            </div>
          </div>
          <div className={styles.gaugeMetrics}>
            <div className={styles.gMetric}>
              <span className="text-success">ETA</span>
              <strong>14 hrs</strong>
            </div>
            <div className={styles.gMetric}>
              <span className="text-secondary">Velocity</span>
              <strong>+42 / hr</strong>
            </div>
          </div>
        </div>

        {/* Global Distribution Map (Mock) */}
        <div className={`${styles.card} ${styles.mapCard}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Worker Demographics</h3>
            <span className={styles.mapBadge}><Globe size={12}/> Worldwide</span>
          </div>
          <div className={styles.mapVisual}>
            <div className={styles.mapGrid} />
            <div className={styles.mapNode} style={{top: '30%', left: '20%'}}><div className={styles.pulse}/></div>
            <div className={styles.mapNode} style={{top: '45%', left: '75%'}}><div className={styles.pulse}/></div>
            <div className={styles.mapNode} style={{top: '60%', left: '50%'}}><div className={styles.pulse}/></div>
          </div>
          <div className={styles.demoStats}>
            <div><span>North America</span><strong>42%</strong></div>
            <div><span>Europe</span><strong>35%</strong></div>
            <div><span>Asia</span><strong>23%</strong></div>
          </div>
        </div>

        {/* Burn Rate Area Chart */}
        <div className={`${styles.card} ${styles.chartCard}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Capital Burn Rate</h3>
            <span className={styles.spendTotal}>Total Spend: $127.50</span>
          </div>
          <div className={styles.chartWrapper}>
            <svg viewBox="0 0 400 100" className={styles.burnChart} preserveAspectRatio="none">
              <defs>
                <linearGradient id="burnGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--danger-color)" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="var(--danger-color)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,80 L50,80 L100,70 L150,60 L200,45 L250,40 L300,20 L350,15 L400,5 L400,100 L0,100 Z" fill="url(#burnGrad)" />
              <path d="M0,80 L50,80 L100,70 L150,60 L200,45 L250,40 L300,20 L350,15 L400,5" fill="none" stroke="var(--danger-color)" strokeWidth="3" />
            </svg>
            <div className={styles.chartAxes}>
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
            </div>
          </div>
        </div>

        {/* Quality Health */}
        <div className={`${styles.card} ${styles.qualityCard}`}>
          <h3 className={styles.cardTitle}>Data Quality Matrix</h3>
          <div className={styles.qualityScore}>
            <div className={styles.qScoreValue}>A+</div>
            <div className={styles.qScoreLabel}>Exceptional Quality</div>
          </div>
          <ul className={styles.qList}>
            <li><ShieldCheck size={16} className="text-success"/> Auto-reject rate at healthy 14%</li>
            <li><ShieldCheck size={16} className="text-success"/> Average worker trust score: 88/100</li>
            <li><ShieldCheck size={16} className="text-success"/> Plagiarism detection: 0 incidents</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
