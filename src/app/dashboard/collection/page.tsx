"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Database, Activity, Users, Plus, 
  Search, Filter, MoreHorizontal, LayoutGrid, List,
  Download, Pause, Trash2, ArrowUpRight, CheckSquare, Clock
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_COLLECTION_JOBS = [
  { id: "COL-901", name: "Dashboard interiors of modern cars", type: "Images", items: 1000, completed: 850, spend: "$127.50", status: "Active", health: "Optimal", velocity: [2,4,8,12,20,35,42], size: "1.2 GB" },
  { id: "COL-902", name: "Voice commands for smart homes", type: "Audio", items: 5000, completed: 5000, spend: "$500.00", status: "Completed", health: "Done", velocity: [40,40,40,40,40,40,40], size: "4.5 GB" },
  { id: "COL-903", name: "Receipt photos in English", type: "Images", items: 25000, completed: 2100, spend: "$420.00", status: "Active", health: "Stalled", velocity: [100,80,50,20,5,2,0], size: "8.1 GB" },
  { id: "COL-904", name: "Pedestrian crosswalks in Tokyo", type: "Video", items: 500, completed: 0, spend: "$0.00", status: "Draft", health: "Pending", velocity: [0,0,0,0,0,0,0], size: "0 MB" },
];

export default function CollectionHub() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedJobs(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className={`animate-fade-in ${styles.hubPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">Data Collection</h1>
          <p className="text-secondary">Source, manage, and export high-fidelity datasets.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn}><Download size={14}/> Export All Data</button>
          <Link href="/jobs/create" className={styles.primaryBtn}>
            <Plus size={16} /> New Campaign
          </Link>
        </div>
      </div>

      {/* Analytics Row */}
      <div className={styles.analyticsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Total Spend</div>
          <div className={styles.metricValue}>$1,047.50</div>
          <div className={styles.metricSub}>Across 4 campaigns</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Assets Collected</div>
          <div className={styles.metricValue}>7,950</div>
          <div className={styles.metricSub}>~13.8 GB Data Volume</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Avg. Auto-Reject Rate</div>
          <div className={styles.metricValue}>14.2%</div>
          <div className={styles.metricSub}>Saved $149.10 in bad data</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Live Stream (Last 1hr)</div>
          <div className={styles.metricValue}>+142</div>
          <div className={styles.metricSub}><span className="text-success">●</span> Receiving assets</div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className={styles.workspaceSection}>
        
        {/* Controls Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <div className={styles.searchBox}>
              <Search size={14} className="text-tertiary" />
              <input type="text" placeholder="Search campaigns..." className={styles.searchInput} />
            </div>
            <button className={styles.filterBtn}>
              <Filter size={14}/> Filters <span className={styles.filterBadge}>2</span>
            </button>
            
            {selectedJobs.length > 0 && (
              <div className={styles.bulkActions}>
                <span className={styles.selectedCount}>{selectedJobs.length} selected</span>
                <button className={styles.bulkBtn}><Pause size={14}/> Pause</button>
                <button className={styles.bulkBtn}><Download size={14}/> Export</button>
                <button className={styles.bulkBtnDanger}><Trash2 size={14}/> Archive</button>
              </div>
            )}
          </div>
          
          <div className={styles.toolbarRight}>
            <div className={styles.viewToggles}>
              <button 
                className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('list')}
              ><List size={16}/></button>
              <button 
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('grid')}
              ><LayoutGrid size={16}/></button>
            </div>
          </div>
        </div>

        {/* LIST VIEW */}
        {viewMode === 'list' && (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '40px' }}><CheckSquare size={14} className="text-tertiary" /></th>
                  <th>Campaign</th>
                  <th>Health & Velocity</th>
                  <th>Progress</th>
                  <th>Spend & Size</th>
                  <th>Status</th>
                  <th aria-label="Actions"></th>
                </tr>
              </thead>
              <tbody>
                {MOCK_COLLECTION_JOBS.map((job) => {
                  const progressPct = job.items > 0 ? Math.round((job.completed / job.items) * 100) : 0;
                  const isSelected = selectedJobs.includes(job.id);
                  
                  return (
                    <tr key={job.id} className={isSelected ? styles.rowSelected : ''}>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => toggleSelect(job.id)}
                          className={styles.checkbox}
                        />
                      </td>
                      <td>
                        <Link href={`/dashboard/collection/${job.id}`} className={styles.jobNameLink}>
                          <div className={styles.tdName}>{job.name}</div>
                          <div className={styles.tdId}>{job.id} • {job.type}</div>
                        </Link>
                      </td>
                      <td>
                        <div className={styles.healthCell}>
                          <span className={`${styles.healthBadge} ${styles[job.health.toLowerCase()]}`}>
                            {job.health}
                          </span>
                          {/* Mini Sparkline */}
                          <svg width="60" height="20" className={styles.miniSparkline}>
                            <polyline 
                              points={job.velocity.map((v, i) => `${i * 10},${20 - (v/50)*20}`).join(' ')} 
                              fill="none" 
                              stroke={job.health === 'Optimal' ? "var(--success-color)" : job.health === 'Stalled' ? "var(--danger-color)" : "var(--text-tertiary)"}
                              strokeWidth="2"
                            />
                          </svg>
                        </div>
                      </td>
                      <td>
                        <div className={styles.progressCell}>
                          <div className={styles.progressText}>
                            <span>{job.completed.toLocaleString()} / {job.items.toLocaleString()}</span>
                            <span>{progressPct}%</span>
                          </div>
                          <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className={styles.spendCell}>
                          <span className={styles.tdSpend}>{job.spend}</span>
                          <span className={styles.tdSize}>{job.size}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[job.status.toLowerCase()]}`}>
                          {job.status}
                        </span>
                      </td>
                      <td className={styles.tdActions}>
                        <Link href={`/dashboard/collection/${job.id}`} className={styles.actionLink}>
                          Review <ArrowUpRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* GRID VIEW */}
        {viewMode === 'grid' && (
          <div className={styles.cardsGrid}>
            {MOCK_COLLECTION_JOBS.map((job) => {
              const progressPct = job.items > 0 ? Math.round((job.completed / job.items) * 100) : 0;
              return (
                <div key={job.id} className={styles.jobCard}>
                  <div className={styles.cardHeader}>
                    <span className={`${styles.statusBadge} ${styles[job.status.toLowerCase()]}`}>
                      {job.status}
                    </span>
                    <button className={styles.iconBtn}><MoreHorizontal size={16} /></button>
                  </div>
                  
                  <div className={styles.cardBody}>
                    <div className={styles.tdId}>{job.id}</div>
                    <Link href={`/dashboard/collection/${job.id}`} className={styles.tdName} style={{fontSize: '1rem', marginBottom: '16px'}}>
                      {job.name}
                    </Link>
                    
                    <div className={styles.cardMetrics}>
                      <div className={styles.cMetric}><span>Type</span><strong>{job.type}</strong></div>
                      <div className={styles.cMetric}><span>Spend</span><strong>{job.spend}</strong></div>
                      <div className={styles.cMetric}><span>Health</span><strong className={styles[job.health.toLowerCase()]}>{job.health}</strong></div>
                    </div>

                    <div className={styles.progressCell} style={{marginTop: '16px'}}>
                      <div className={styles.progressText}>
                        <span>{job.completed.toLocaleString()} / {job.items.toLocaleString()}</span>
                        <span>{progressPct}%</span>
                      </div>
                      <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <Link href={`/dashboard/collection/${job.id}`} className={styles.cardActionBtn}>
                      Open Workspace <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
