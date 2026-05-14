"use client";

import Link from "next/link";
import { 
  Activity, MoreHorizontal, Database, Target, Clock, ArrowUpRight, Plus 
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_BOARD = {
  active: [
    { id: "COL-901", name: "Dashboard interiors of modern cars", type: "Collection", progress: 85, spend: "$127.50", workers: 142 },
    { id: "LBL-892", name: "Categorize vehicle type", type: "Labeling", progress: 94, spend: "$1,420.00", workers: 84 },
    { id: "LBL-893", name: "Traffic signs bounding boxes", type: "Labeling", progress: 24, spend: "$600.00", workers: 12 },
  ],
  qa: [
    { id: "COL-903", name: "Receipt photos in English", type: "Collection", progress: 100, spend: "$420.00", workers: 56 },
  ],
  completed: [
    { id: "COL-902", name: "Voice commands for smart homes", type: "Collection", progress: 100, spend: "$500.00", workers: 310 },
    { id: "LBL-894", name: "Transcribe audio clips", type: "Labeling", progress: 100, spend: "$400.00", workers: 45 },
  ],
  drafts: [
    { id: "COL-904", name: "Pedestrian crosswalks in Tokyo", type: "Collection", progress: 0, spend: "$0.00", workers: 0 },
  ]
};

export default function GlobalCampaigns() {
  return (
    <div className={`animate-fade-in ${styles.campaignsPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">Global Campaigns</h1>
          <p className="text-secondary">Bird's-eye Kanban view of all data operations across the organization.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn}>View Timeline</button>
          <Link href="/jobs/create" className={styles.primaryBtn}>
            <Plus size={16} /> New Operation
          </Link>
        </div>
      </div>

      <div className={styles.kanbanBoard}>
        
        {/* Active Column */}
        <div className={styles.column}>
          <div className={styles.colHeader}>
            <div className={styles.colTitle}>
              <span className={styles.dot} style={{background: 'var(--success-color)'}}/> Active Execution
            </div>
            <span className={styles.colCount}>{MOCK_BOARD.active.length}</span>
          </div>
          
          <div className={styles.colBody}>
            {MOCK_BOARD.active.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* QA Column */}
        <div className={styles.column}>
          <div className={styles.colHeader}>
            <div className={styles.colTitle}>
              <span className={styles.dot} style={{background: '#F5A623'}}/> QA & Resolution
            </div>
            <span className={styles.colCount}>{MOCK_BOARD.qa.length}</span>
          </div>
          
          <div className={styles.colBody}>
            {MOCK_BOARD.qa.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* Completed Column */}
        <div className={styles.column}>
          <div className={styles.colHeader}>
            <div className={styles.colTitle}>
              <span className={styles.dot} style={{background: 'var(--text-tertiary)'}}/> Completed & Exported
            </div>
            <span className={styles.colCount}>{MOCK_BOARD.completed.length}</span>
          </div>
          
          <div className={styles.colBody}>
            {MOCK_BOARD.completed.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* Drafts Column */}
        <div className={styles.column}>
          <div className={styles.colHeader}>
            <div className={styles.colTitle}>
              <span className={styles.dot} style={{background: '#3291ff'}}/> Drafts & Configuration
            </div>
            <span className={styles.colCount}>{MOCK_BOARD.drafts.length}</span>
          </div>
          
          <div className={styles.colBody}>
            {MOCK_BOARD.drafts.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function JobCard({ job }: { job: any }) {
  const Icon = job.type === 'Collection' ? Database : Target;
  
  return (
    <div className={styles.jobCard}>
      <div className={styles.cardTop}>
        <div className={styles.cardType}>
          <Icon size={12} /> {job.type}
        </div>
        <button className={styles.iconBtn}><MoreHorizontal size={14}/></button>
      </div>
      
      <Link href={`/dashboard/campaigns/${job.id}`} className={styles.cardTitle}>
        {job.name}
      </Link>
      <div className={styles.cardId}>{job.id}</div>

      {job.progress > 0 && (
        <div className={styles.progressContainer}>
          <div className={styles.progressHeader}>
            <span>Completion</span>
            <span>{job.progress}%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{width: `${job.progress}%`}} />
          </div>
        </div>
      )}

      <div className={styles.cardMetrics}>
        <div className={styles.metric}><Activity size={12}/> {job.spend}</div>
        <div className={styles.metric}><Clock size={12}/> {job.workers} workers</div>
      </div>

      <div className={styles.cardActions}>
        <Link href={`/dashboard/campaigns/${job.id}/manager`} className={styles.manageBtn}>
          Configure <ArrowUpRight size={14}/>
        </Link>
      </div>
    </div>
  );
}
