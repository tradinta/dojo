"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Target, Plus, Search, Filter, MoreHorizontal, LayoutGrid, List,
  Download, Pause, Trash2, ArrowUpRight, CheckSquare
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_LABEL_JOBS = [
  { id: "LBL-892", name: "Categorize vehicle type", type: "Categorical", items: 15000, completed: 14200, spend: "$1,420.00", status: "Active", health: "Optimal", consensus: [80, 85, 90, 92, 94, 94, 95] },
  { id: "LBL-893", name: "Draw bounding boxes on traffic signs", type: "Bounding Box", items: 5000, completed: 1200, spend: "$600.00", status: "Active", health: "Stalled", consensus: [95, 90, 85, 70, 60, 55, 50] },
  { id: "LBL-894", name: "Transcribe short audio clips", type: "Transcription", items: 2000, completed: 2000, spend: "$400.00", status: "Completed", health: "Done", consensus: [98, 98, 98, 98, 98, 98, 98] },
  { id: "LBL-895", name: "Sentiment analysis on tweets", type: "Categorical", items: 50000, completed: 0, spend: "$0.00", status: "Draft", health: "Pending", consensus: [0,0,0,0,0,0,0] },
];

export default function LabelingHub() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedJobs(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className={`animate-fade-in ${styles.hubPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">Data Labeling</h1>
          <p className="text-secondary">Manage labeling pipelines, monitor consensus rates, and resolve conflicts.</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn}><Download size={14}/> Export Labels</button>
          <Link href="/dashboard/create/label" className={styles.primaryBtn}>
            <Plus size={16} /> New Labeling Job
          </Link>
        </div>
      </div>

      {/* Analytics Row */}
      <div className={styles.analyticsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Total Spend</div>
          <div className={styles.metricValue}>$2,420.00</div>
          <div className={styles.metricSub}>Across 4 campaigns</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Items Finalized</div>
          <div className={styles.metricValue}>17,400</div>
          <div className={styles.metricSub}>With confirmed consensus</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Avg. Consensus Rate</div>
          <div className={styles.metricValue}>94.2%</div>
          <div className={styles.metricSub}>Labels matching on first pass</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Conflicts to Resolve</div>
          <div className={styles.metricValue}>142</div>
          <div className={styles.metricSub}><span className="text-warning">●</span> Manual review required</div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className={styles.workspaceSection}>
        
        {/* Controls Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <div className={styles.searchBox}>
              <Search size={14} className="text-tertiary" />
              <input type="text" placeholder="Search labeling jobs..." className={styles.searchInput} />
            </div>
            <button className={styles.filterBtn}>
              <Filter size={14}/> Filters <span className={styles.filterBadge}>1</span>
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
                  <th>Health & Consensus</th>
                  <th>Progress</th>
                  <th>Spend & Mode</th>
                  <th>Status</th>
                  <th aria-label="Actions"></th>
                </tr>
              </thead>
              <tbody>
                {MOCK_LABEL_JOBS.map((job) => {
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
                        <Link href={`/dashboard/labeling/${job.id}`} className={styles.jobNameLink}>
                          <div className={styles.tdName}>{job.name}</div>
                          <div className={styles.tdId}>{job.id} • {job.type}</div>
                        </Link>
                      </td>
                      <td>
                        <div className={styles.healthCell}>
                          <span className={`${styles.healthBadge} ${styles[job.health.toLowerCase()]}`}>
                            {job.health}
                          </span>
                          <svg width="60" height="20" className={styles.miniSparkline}>
                            <polyline 
                              points={job.consensus.map((v, i) => `${i * 10},${20 - (v/100)*20}`).join(' ')} 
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
                          <span className={styles.tdSize}>Auto-consensus</span>
                        </div>
                      </td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[job.status.toLowerCase()]}`}>
                          {job.status}
                        </span>
                      </td>
                      <td className={styles.tdActions}>
                        <Link href={`/dashboard/labeling/${job.id}`} className={styles.actionLink}>
                          Workspace <ArrowUpRight size={14} />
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
            {MOCK_LABEL_JOBS.map((job) => {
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
                    <Link href={`/dashboard/labeling/${job.id}`} className={styles.tdName} style={{fontSize: '1rem', marginBottom: '16px'}}>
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
                    <Link href={`/dashboard/labeling/${job.id}`} className={styles.cardActionBtn}>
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
