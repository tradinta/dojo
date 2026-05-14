import Link from "next/link";
import { 
  Activity, BarChart3, Database, TrendingUp, AlertTriangle, 
  CheckCircle2, Clock, MoreHorizontal, ArrowUpRight
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_QA_QUEUE = [
  { id: "LBL-892", task: "Categorize vehicle type", status: "Conflict", time: "2m ago" },
  { id: "LBL-893", task: "Draw bounding box", status: "Pending Review", time: "15m ago" },
  { id: "IMG-104", task: "Dashboard interior photo", status: "Flagged", time: "1h ago" },
];

const MOCK_ACTIVITY = [
  { action: "Campaign 'Traffic Signs' completed 10k items", time: "Today, 10:42 AM", type: "success" },
  { action: "Wallet auto-recharged $500.00", time: "Yesterday, 2:15 PM", type: "info" },
  { action: "API Key 'Production' was rotated", time: "Oct 12, 09:00 AM", type: "warning" },
];

export default function DashboardOverview() {
  return (
    <div className={`animate-fade-in ${styles.dashboard}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Workspace Overview</h1>
        <div className={styles.headerActions}>
          <Link href="/dashboard/create/label" className={styles.primaryBtn}>
            New Campaign
          </Link>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Total Spend (MTD)</span>
            <div className={styles.iconBox}><Database size={16} /></div>
          </div>
          <div className={styles.metricValue}>$4,520.00</div>
          <div className={styles.metricFooter}>
            <span className={styles.trendUp}><TrendingUp size={12}/> 12.5%</span> 
            <span className={styles.metricSubtitle}>vs last month</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Active Campaigns</span>
            <div className={styles.iconBox}><Activity size={16} /></div>
          </div>
          <div className={styles.metricValue}>4</div>
          <div className={styles.metricFooter}>
            <span className={styles.metricSubtitle}>3 Data, 1 Labeling</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Total Submissions</span>
            <div className={styles.iconBox}><BarChart3 size={16} /></div>
          </div>
          <div className={styles.metricValue}>18,492</div>
          <div className={styles.metricFooter}>
            <span className={styles.trendUp}><TrendingUp size={12}/> 4,200</span> 
            <span className={styles.metricSubtitle}>this week</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className={styles.mainGrid}>
        
        {/* CHART SECTION (MOCK SVG) */}
        <div className={`${styles.panel} ${styles.chartPanel}`}>
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>Submission Volume</h3>
            <select className={styles.chartSelect}>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className={styles.chartWrapper}>
            {/* Extremely premium mock SVG chart */}
            <svg viewBox="0 0 800 200" className={styles.svgChart} preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d="M0,180 C100,180 150,120 200,130 C250,140 300,80 350,90 C400,100 450,40 500,60 C550,80 600,150 650,130 C700,110 750,50 800,20 L800,200 L0,200 Z" 
                fill="url(#chartGradient)"
              />
              <path 
                d="M0,180 C100,180 150,120 200,130 C250,140 300,80 350,90 C400,100 450,40 500,60 C550,80 600,150 650,130 C700,110 750,50 800,20" 
                fill="none" 
                stroke="var(--text-primary)" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              {/* Data Points */}
              <circle cx="200" cy="130" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
              <circle cx="350" cy="90" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
              <circle cx="500" cy="60" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
              <circle cx="650" cy="130" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
              <circle cx="800" cy="20" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
            </svg>
            
            <div className={styles.chartXAxis}>
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>

        {/* SIDE PANELS */}
        <div className={styles.sidePanels}>
          
          {/* QA Queue */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>Manual QA Queue</h3>
              <Link href="/dashboard/qa" className={styles.panelLink}>View All <ArrowUpRight size={14}/></Link>
            </div>
            <div className={styles.queueList}>
              {MOCK_QA_QUEUE.map((item, i) => (
                <div key={i} className={styles.queueItem}>
                  <div className={styles.queueIcon}>
                    {item.status === 'Conflict' ? <AlertTriangle size={14} className="text-warning" style={{color:'#F5A623'}} /> : <Clock size={14} className="text-tertiary" />}
                  </div>
                  <div className={styles.queueContent}>
                    <div className={styles.queueTask}>{item.task}</div>
                    <div className={styles.queueMeta}>{item.id} • {item.status}</div>
                  </div>
                  <div className={styles.queueAction}>
                    <button className={styles.resolveBtn}>Review</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3 className={styles.panelTitle}>System Activity</h3>
              <button className={styles.iconBtn}><MoreHorizontal size={16} /></button>
            </div>
            <div className={styles.activityFeed}>
              {MOCK_ACTIVITY.map((log, i) => (
                <div key={i} className={styles.activityItem}>
                  <div className={styles.activityLine} />
                  <div className={`${styles.activityDot} ${styles[log.type]}`} />
                  <div className={styles.activityContent}>
                    <div className={styles.activityText}>{log.action}</div>
                    <div className={styles.activityTime}>{log.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
