"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  CheckCircle2, Clock, XCircle, AlertTriangle, 
  ArrowUpRight, ImageIcon, Target, ChevronDown
} from "lucide-react";
import styles from "./page.module.css";

const SUBMISSIONS = [
  { id: "SUB-8821", quest: "Dashboard interiors of modern cars", type: "Image", amount: "$0.15", date: "2 hours ago", status: "approved" },
  { id: "SUB-8820", quest: "Dashboard interiors of modern cars", type: "Image", amount: "$0.15", date: "3 hours ago", status: "pending" },
  { id: "SUB-8819", quest: "Dashboard interiors of modern cars", type: "Image", amount: "$0.00", date: "5 hours ago", status: "rejected", reason: "Image too blurry. Exif missing." },
  { id: "SUB-8812", quest: "Categorize vehicle types in traffic", type: "Label", amount: "$0.02", date: "Yesterday", status: "approved" },
  { id: "SUB-8811", quest: "Categorize vehicle types in traffic", type: "Label", amount: "$0.02", date: "Yesterday", status: "approved" },
];

export default function Submissions() {
  const [filter, setFilter] = useState("all");

  return (
    <div className={`animate-fade-in ${styles.submissionsPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">My Submissions</h1>
          <p className="text-secondary">Track the approval status of your completed tasks.</p>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Approval Rate</span>
            <CheckCircle2 size={16} className="text-success" />
          </div>
          <div className={styles.metricValue}>98.4%</div>
          <div className={styles.metricDesc}>Great standing</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Pending Review</span>
            <Clock size={16} className="text-warning" style={{color:'#F5A623'}} />
          </div>
          <div className={styles.metricValue}>142 items</div>
          <div className={styles.metricDesc}>Est. payout: $21.50</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricTitle}>Rejected</span>
            <XCircle size={16} className="text-danger" />
          </div>
          <div className={styles.metricValue}>3 items</div>
          <div className={styles.metricDesc}>In the last 30 days</div>
        </div>
      </div>

      <div className={styles.logContainer}>
        <div className={styles.toolbar}>
          <div className={styles.tabs}>
            <button className={`${styles.tab} ${filter === 'all' ? styles.activeTab : ''}`} onClick={() => setFilter('all')}>All History</button>
            <button className={`${styles.tab} ${filter === 'pending' ? styles.activeTab : ''}`} onClick={() => setFilter('pending')}>Pending</button>
            <button className={`${styles.tab} ${filter === 'rejected' ? styles.activeTab : ''}`} onClick={() => setFilter('rejected')}>Rejected / Appeals</button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Submission ID</th>
                <th>Quest Origin</th>
                <th>Format</th>
                <th>Date Submitted</th>
                <th>Status</th>
                <th style={{textAlign: 'right'}}>Payout</th>
              </tr>
            </thead>
            <tbody>
              {SUBMISSIONS.filter(s => filter === 'all' || s.status === filter).map(sub => (
                <tr key={sub.id}>
                  <td>
                    <div className={styles.tdId}>{sub.id}</div>
                  </td>
                  <td>
                    <div className={styles.tdQuest}>{sub.quest}</div>
                  </td>
                  <td>
                    <div className={styles.tdType}>
                      {sub.type === 'Image' ? <ImageIcon size={14}/> : <Target size={14}/>}
                      {sub.type}
                    </div>
                  </td>
                  <td className={styles.tdDate}>{sub.date}</td>
                  <td>
                    <div className={`${styles.statusBadge} ${styles[sub.status]}`}>
                      {sub.status === 'approved' && <CheckCircle2 size={12}/>}
                      {sub.status === 'pending' && <Clock size={12}/>}
                      {sub.status === 'rejected' && <XCircle size={12}/>}
                      {sub.status}
                    </div>
                    {sub.status === 'rejected' && (
                      <div className={styles.rejectionReason}>
                        Reason: {sub.reason} <button className={styles.appealBtn}>Appeal</button>
                      </div>
                    )}
                  </td>
                  <td style={{textAlign: 'right'}}>
                    <div className={`${styles.tdAmount} ${sub.status === 'approved' ? styles.amountEarned : ''}`}>
                      {sub.amount}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
