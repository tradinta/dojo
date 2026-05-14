"use client";

import Link from "next/link";
import { 
  Zap, Flame, ShieldCheck, TrendingUp, Clock, 
  ArrowRight, CheckCircle2, Image as ImageIcon, MessageSquare
} from "lucide-react";
import styles from "./page.module.css";

export default function WorkerHub() {
  return (
    <div className={`animate-fade-in ${styles.hubPage}`}>
      
      <div className={styles.welcomeBanner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.greeting}>Welcome back, Jack 👋</h1>
          <p className={styles.greetingSub}>There are <strong>12 high-paying quests</strong> matching your trust tier today.</p>
        </div>
        <div className={styles.trustScoreBadge}>
          <div className={styles.trustScoreLabel}><ShieldCheck size={16}/> Trust Score</div>
          <div className={styles.trustScoreValue}>94<span className={styles.trustMax}>/100</span></div>
          <div className={styles.trustProgress}>
            <div className={styles.trustFill} style={{width: '94%'}} />
          </div>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Pending Earnings</span>
            <Clock size={16} className="text-warning" />
          </div>
          <div className={styles.metricValue}>$142.50</div>
          <div className={styles.metricDesc}>Awaiting requester approval</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Available Balance</span>
            <Zap size={16} className="text-success" />
          </div>
          <div className={styles.metricValue}>$420.00</div>
          <Link href="/worker/wallet" className={styles.withdrawLink}>Withdraw Funds <ArrowRight size={14}/></Link>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Accuracy Rate</span>
            <TargetIcon size={16} className="text-primary" />
          </div>
          <div className={styles.metricValue}>98.2%</div>
          <div className={styles.metricDesc}>Last 30 days</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Current Streak</span>
            <Flame size={16} className="text-danger" />
          </div>
          <div className={styles.metricValue}>12 Days</div>
          <div className={styles.metricDesc}>+5% earnings bonus active!</div>
        </div>
      </div>

      <div className={styles.splitGrid}>
        
        {/* RECOMMENDED QUESTS */}
        <div className={styles.questsSection}>
          <div className={styles.sectionHeader}>
            <h2 className="h2">Recommended Quests</h2>
            <Link href="/worker/quests" className={styles.viewAll}>View all <ArrowRight size={14}/></Link>
          </div>
          
          <div className={styles.questList}>
            <div className={styles.questCard}>
              <div className={styles.questIcon} style={{background: 'rgba(50, 145, 255, 0.1)', color: '#3291ff'}}>
                <ImageIcon size={20} />
              </div>
              <div className={styles.questInfo}>
                <h3 className={styles.questTitle}>Dashboard interiors of modern cars</h3>
                <div className={styles.questMeta}>
                  <span className={styles.badgeLabel}>Image Collection</span>
                  <span className={styles.dot}/>
                  <span>140 items left</span>
                </div>
              </div>
              <div className={styles.questPay}>
                <div className={styles.payAmount}>$0.15</div>
                <div className={styles.payUnit}>per photo</div>
              </div>
              <Link href="/worker/quests/COL-901" className={styles.startBtn}>Start</Link>
            </div>

            <div className={styles.questCard}>
              <div className={styles.questIcon} style={{background: 'rgba(177, 98, 255, 0.1)', color: '#b162ff'}}>
                <TargetIcon size={20} />
              </div>
              <div className={styles.questInfo}>
                <h3 className={styles.questTitle}>Categorize vehicle type</h3>
                <div className={styles.questMeta}>
                  <span className={styles.badgeLabel}>Data Labeling</span>
                  <span className={styles.dot}/>
                  <span>1,200 items left</span>
                </div>
              </div>
              <div className={styles.questPay}>
                <div className={styles.payAmount}>$0.02</div>
                <div className={styles.payUnit}>per label</div>
              </div>
              <Link href="/worker/quests/LBL-892" className={styles.startBtn}>Start</Link>
            </div>

            <div className={styles.questCard}>
              <div className={styles.questIcon} style={{background: 'rgba(245, 166, 35, 0.1)', color: '#F5A623'}}>
                <MessageSquare size={20} />
              </div>
              <div className={styles.questInfo}>
                <h3 className={styles.questTitle}>Sentiment analysis on tweets</h3>
                <div className={styles.questMeta}>
                  <span className={styles.badgeLabel}>Text Labeling</span>
                  <span className={styles.dot}/>
                  <span>50,000 items left</span>
                </div>
              </div>
              <div className={styles.questPay}>
                <div className={styles.payAmount}>$0.01</div>
                <div className={styles.payUnit}>per label</div>
              </div>
              <Link href="/worker/quests/LBL-895" className={styles.startBtn}>Start</Link>
            </div>
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className={styles.activitySection}>
          <div className={styles.sectionHeader}>
            <h2 className="h2">Recent Approvals</h2>
          </div>
          
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}><CheckCircle2 size={16} className="text-success"/></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineTitle}>Batch Approved: Traffic Signs</div>
                <div className={styles.timelineEarned}>+$12.50 added to balance</div>
                <div className={styles.timelineTime}>2 hours ago</div>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}><CheckCircle2 size={16} className="text-success"/></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineTitle}>Submission Accepted: Receipt Photo</div>
                <div className={styles.timelineEarned}>+$0.50 added to balance</div>
                <div className={styles.timelineTime}>5 hours ago</div>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}><TrendingUp size={16} className="text-primary"/></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineTitle}>Trust Score Increased</div>
                <div className={styles.timelineEarned}>Moved from 92 to 94</div>
                <div className={styles.timelineTime}>Yesterday</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function TargetIcon({ className, size }: { className?: string, size?: number }) {
  return (
    <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  );
}
