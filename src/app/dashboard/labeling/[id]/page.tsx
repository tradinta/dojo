"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Check, ShieldAlert, Zap, 
  Settings, User, Map, AlertTriangle, MessageSquare
} from "lucide-react";
import styles from "./page.module.css";
import { useParams } from "next/navigation";

// Mock data for labeling conflict resolution
const MOCK_CONFLICTS = Array.from({length: 4}).map((_, i) => ({
  id: `CNF-901-${i}`,
  url: `https://cdn.opendojo.ai/cdn-cgi/image/width=720,quality=80,format=auto/examples/images/bf3e66e0-18d0-4fa4-bc44-e730c769174a.jpg`,
  time: `${Math.floor(Math.random() * 50) + 1}m ago`,
  labels: [
    { worker: "User_4821", trust: 88, value: "SUV", selected: false },
    { worker: "User_9122", trust: 62, value: "Sedan", selected: false },
    { worker: "User_1102", trust: 95, value: "Crossover", selected: false }
  ],
  resolved: false
}));

export default function LabelingWorkspace() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : "LBL-892";
  
  const [conflicts, setConflicts] = useState(MOCK_CONFLICTS);

  const resolveConflict = (conflictIndex: number, labelIndex: number) => {
    const newConflicts = [...conflicts];
    newConflicts[conflictIndex].labels.forEach((l, i) => l.selected = (i === labelIndex));
    newConflicts[conflictIndex].resolved = true;
    setConflicts(newConflicts);
  };

  return (
    <div className={`animate-fade-in ${styles.workspacePage}`}>
      
      {/* Header Context */}
      <div className={styles.workspaceHeader}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard/labeling" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Labeling
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Categorize vehicle type</h1>
            <span className={styles.badgeId}>{id}</span>
            <span className={styles.badgeConflict}>Needs Review</span>
          </div>
          <div className={styles.metaRow}>
            <span><AlertTriangle size={14}/> 142 Conflicts Detected</span>
            <span className={styles.dot}/>
            <span><Map size={14}/> Worldwide workers</span>
          </div>
        </div>
        
        <div className={styles.headerRight}>
          <button className={styles.iconBtn} title="Settings"><Settings size={18}/></button>
          <button className={styles.secondaryBtn}>
            <MessageSquare size={14} /> Message Review Team
          </button>
        </div>
      </div>

      <div className={styles.mainLayout}>
        
        {/* Conflict Resolution Grid */}
        <div className={styles.reviewSection}>
          <div className={styles.sectionHeader}>
            <h2 className="h2">Conflict Resolution Queue</h2>
            <p className="text-secondary text-sm">Workers submitted disagreeing labels. Select the correct label to override and finalize.</p>
          </div>

          <div className={styles.conflictList}>
            {conflicts.map((conflict, cIdx) => (
              <div key={conflict.id} className={`${styles.conflictCard} ${conflict.resolved ? styles.resolvedCard : ''}`}>
                
                <div className={styles.assetPreview}>
                  <img src={conflict.url} alt="To be labeled" className={styles.assetImg} />
                  {conflict.resolved && (
                    <div className={styles.resolvedOverlay}>
                      <Check size={32} className="text-success" />
                      <span>Resolved</span>
                    </div>
                  )}
                </div>

                <div className={styles.labelsPanel}>
                  <div className={styles.labelsHeader}>
                    <span>Submitted Labels</span>
                    <span className={styles.timeInfo}>{conflict.time}</span>
                  </div>
                  
                  <div className={styles.labelsGrid}>
                    {conflict.labels.map((label, lIdx) => (
                      <div 
                        key={lIdx} 
                        className={`${styles.labelOption} ${label.selected ? styles.labelSelected : ''} ${conflict.resolved && !label.selected ? styles.labelMuted : ''}`}
                        onClick={() => !conflict.resolved && resolveConflict(cIdx, lIdx)}
                      >
                        <div className={styles.labelHeader}>
                          <div className={styles.workerInfo}>
                            <User size={12} /> {label.worker}
                          </div>
                          <div className={styles.trustScore}>T:{label.trust}</div>
                        </div>
                        <div className={styles.labelValue}>{label.value}</div>
                        
                        {!conflict.resolved && (
                          <button className={styles.selectBtn}>Select as correct</button>
                        )}
                        {label.selected && (
                          <div className={styles.winnerBadge}><Check size={14}/> Finalized</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Context Sidebar */}
        <div className={styles.contextSidebar}>
          
          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Consensus Rules Engine</h3>
            <p className="text-secondary text-sm mb-4">Current threshold: <strong>2/3 Match</strong>. Adjust rules to force higher accuracy.</p>
            <ul className={styles.logicList}>
              <li><ShieldAlert size={14} className="text-primary"/> Require 3/3 Match</li>
              <li><ShieldAlert size={14} className="text-primary"/> Weight by Trust Score</li>
            </ul>
            <button className={styles.secondaryBtnFull}>Edit Consensus Logic</button>
          </div>

          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Live Guidelines</h3>
            <p className="text-secondary text-sm mb-4">Update worker instructions in real-time if you notice consistent mistakes.</p>
            <textarea 
              className={styles.instructionEditor} 
              defaultValue="Remember: Crossovers (CUVs) look like SUVs but are built on car chassis. If unsure, label as SUV."
            />
            <button className={styles.saveBtn}>Deploy Update</button>
          </div>

          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Project Health</h3>
            <div className={styles.budgetRow}>
              <span>Items Finalized</span>
              <strong>14,200 / 15K</strong>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `94%` }} />
            </div>
            <div className={styles.budgetWarning} style={{marginTop: '16px'}}>
              <Zap size={14} /> Nearing completion. Export ready soon.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
