"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Users, Map, ShieldCheck, Activity, Search, Filter, 
  MoreHorizontal, Download, Ban, ArrowUpRight, Award, Zap
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_WORKERS = [
  { id: "WKR-4921", handle: "@data_ninja", region: "North America", trust: 98, earnings: "$4,250.00", active: 3, status: "Active" },
  { id: "WKR-8122", handle: "@label_pro", region: "Europe", trust: 92, earnings: "$1,820.50", active: 1, status: "Active" },
  { id: "WKR-1002", handle: "@image_guru", region: "Asia", trust: 85, earnings: "$940.00", active: 2, status: "Active" },
  { id: "WKR-5511", handle: "@fast_typer", region: "South America", trust: 42, earnings: "$12.00", active: 0, status: "Restricted" },
  { id: "WKR-9934", handle: "@pixel_perfect", region: "Europe", trust: 95, earnings: "$2,100.00", active: 4, status: "Active" },
  { id: "WKR-3321", handle: "@bot_suspect", region: "Unknown", trust: 12, earnings: "$0.00", active: 0, status: "Banned" },
];

export default function WorkerPool() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className={`animate-fade-in ${styles.workersPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">Global Worker Pool</h1>
          <p className="text-secondary">Analyze, reward, and restrict your decentralized workforce.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn}><Download size={14}/> Export Roster</button>
          <button className={styles.primaryBtn}><Zap size={14}/> Auto-Purge Low Trust</button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className={styles.analyticsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <Users size={16} className="text-tertiary" />
          </div>
          <div className={styles.metricValue}>14,240</div>
          <div className={styles.metricLabel}>Total Active Workers</div>
          <div className={styles.metricTrend}><ArrowUpRight size={12}/> +12% this month</div>
        </div>
        
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <ShieldCheck size={16} className="text-tertiary" />
          </div>
          <div className={styles.metricValue}>84.2</div>
          <div className={styles.metricLabel}>Avg Global Trust Score</div>
          <div className={styles.metricTrend}><ArrowUpRight size={12}/> +2.1 pts</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <Award size={16} className="text-tertiary" />
          </div>
          <div className={styles.metricValue}>$18,420</div>
          <div className={styles.metricLabel}>Lifetime Payouts</div>
          <div className={styles.metricTrend}>Across all operations</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <Ban size={16} className="text-tertiary" />
          </div>
          <div className={styles.metricValue}>142</div>
          <div className={styles.metricLabel}>Workers Restricted</div>
          <div className={styles.metricTrend} style={{color: 'var(--danger-color)'}}>Quality gates triggered</div>
        </div>
      </div>

      {/* Distribution Chart & Demographics */}
      <div className={styles.middleGrid}>
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Trust Score Distribution</h3>
            <span className={styles.badgeLabel}>Normal Curve</span>
          </div>
          <p className="text-secondary text-sm mb-6">Workers below 50 T-Score are automatically restricted from high-paying campaigns.</p>
          
          <div className={styles.chartWrapper}>
            <svg viewBox="0 0 400 120" className={styles.distributionChart} preserveAspectRatio="none">
              <defs>
                <linearGradient id="distGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Bell curve approximation */}
              <path d="M0,120 C50,120 100,110 150,70 C200,10 250,10 300,70 C350,110 380,120 400,120 L400,120 L0,120 Z" fill="url(#distGrad)" />
              <path d="M0,120 C50,120 100,110 150,70 C200,10 250,10 300,70 C350,110 380,120 400,120" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
              
              {/* Threshold Line */}
              <line x1="120" y1="0" x2="120" y2="120" stroke="var(--danger-color)" strokeWidth="1" strokeDasharray="4 4" />
              <text x="125" y="15" fill="var(--danger-color)" fontSize="10" fontWeight="bold">T:50 GATE</text>
            </svg>
            <div className={styles.chartAxes}>
              <span>T:0</span>
              <span>T:25</span>
              <span>T:50</span>
              <span>T:75</span>
              <span>T:100</span>
            </div>
          </div>
        </div>

        <div className={styles.mapCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Live Worker Origins</h3>
            <span className={styles.badgeLabel}>Last 24hrs</span>
          </div>
          <div className={styles.mapContainer}>
            <div className={styles.mapBg} />
            <div className={styles.mapDot} style={{top: '25%', left: '15%'}} />
            <div className={styles.mapDot} style={{top: '35%', left: '25%'}} />
            <div className={styles.mapDot} style={{top: '55%', left: '45%'}} />
            <div className={styles.mapDot} style={{top: '40%', left: '75%'}} />
            <div className={styles.mapDot} style={{top: '60%', left: '80%'}} />
          </div>
        </div>
      </div>

      {/* Worker Roster Table */}
      <div className={styles.rosterSection}>
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Search size={14} className="text-tertiary" />
            <input 
              type="text" 
              placeholder="Search by ID or Handle..." 
              className={styles.searchInput} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className={styles.toolbarRight}>
            <button className={styles.filterBtn}><Filter size={14}/> Region</button>
            <button className={styles.filterBtn}><Filter size={14}/> Status</button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Worker ID</th>
                <th>Region</th>
                <th>Trust Score</th>
                <th>Lifetime Earnings</th>
                <th>Active Campaigns</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_WORKERS.map(worker => (
                <tr key={worker.id}>
                  <td>
                    <div className={styles.tdId}>{worker.id}</div>
                    <div className={styles.tdHandle}>{worker.handle}</div>
                  </td>
                  <td>
                    <div className={styles.tdRegion}><Map size={12}/> {worker.region}</div>
                  </td>
                  <td>
                    <div className={`${styles.trustBadge} ${worker.trust >= 80 ? styles.trustHigh : worker.trust >= 50 ? styles.trustMed : styles.trustLow}`}>
                      T:{worker.trust}
                    </div>
                  </td>
                  <td className={styles.tdEarnings}>{worker.earnings}</td>
                  <td>
                    <div className={styles.tdActive}>{worker.active} operations</div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[worker.status.toLowerCase()]}`}>
                      {worker.status}
                    </span>
                  </td>
                  <td style={{textAlign: 'right'}}>
                    <button className={styles.iconBtn}><MoreHorizontal size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className={styles.pagination}>
          <span className="text-secondary text-sm">Showing 1-6 of 14,240 workers</span>
          <div className={styles.pageControls}>
            <button className={styles.pageBtn} disabled>Prev</button>
            <button className={styles.pageBtn}>Next</button>
          </div>
        </div>
      </div>

    </div>
  );
}
