"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Check, X, ShieldAlert, Zap, Keyboard, Play, 
  Settings, User, DownloadCloud, Image as ImageIcon, Map
} from "lucide-react";
import styles from "./page.module.css";
import { useParams } from "next/navigation";

// Mock data for a specific campaign
const MOCK_ASSETS = Array.from({length: 12}).map((_, i) => ({
  id: `AST-901-${i}`,
  url: `https://cdn.opendojo.ai/cdn-cgi/image/width=720,quality=80,format=auto/examples/images/bf3e66e0-18d0-4fa4-bc44-e730c769174a.jpg`,
  worker: `User_${Math.floor(Math.random() * 9000) + 1000}`,
  trust: Math.floor(Math.random() * 40) + 60,
  time: `${Math.floor(Math.random() * 50) + 1}m ago`,
  status: "Pending"
}));

export default function CampaignWorkspace() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : "COL-901";
  
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [slideshowMode, setSlideshowMode] = useState(false);

  const handleReview = (index: number, action: "Approved" | "Rejected") => {
    const newAssets = [...assets];
    newAssets[index].status = action;
    setAssets(newAssets);
  };

  return (
    <div className={`animate-fade-in ${styles.workspacePage}`}>
      
      {/* Header Context */}
      <div className={styles.workspaceHeader}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard/collection" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Collection
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Dashboard interiors of modern cars</h1>
            <span className={styles.badgeId}>{id}</span>
            <span className={styles.badgeOptimal}>Healthy</span>
            <span className={styles.badgeUnique}>99.2% Unique</span>
          </div>
          <div className={styles.metaRow}>
            <span><ImageIcon size={14}/> 850 / 1000 Collected</span>
            <span className={styles.dot}/>
            <span><DownloadCloud size={14}/> AWS S3 Sync Active</span>
            <span className={styles.dot}/>
            <span><Map size={14}/> Worldwide</span>
          </div>
        </div>
        
        <div className={styles.headerRight}>
          <button className={styles.iconBtn} title="Settings"><Settings size={18}/></button>
          <button className={styles.secondaryBtn} onClick={() => setSlideshowMode(!slideshowMode)}>
            <Play size={14} /> Auto-play Review
          </button>
        </div>
      </div>

      <div className={styles.mainLayout}>
        
        {/* Review Grid */}
        <div className={styles.reviewSection}>
          <div className={styles.sectionHeader}>
            <h2 className="h2">Awaiting Manual Review</h2>
            <div className={styles.shortcutHint}>
              <Keyboard size={14} /> Press <strong>A</strong> to Approve, <strong>R</strong> to Reject
            </div>
          </div>

          <div className={`${styles.assetGrid} ${slideshowMode ? styles.slideshowMode : ''}`}>
            {assets.map((asset, i) => (
              <div key={asset.id} className={`${styles.assetCard} ${styles[asset.status.toLowerCase()]}`}>
                
                <div className={styles.imgWrapper}>
                  <img src={asset.url} alt="Submission" className={styles.assetImg} />
                  {asset.status !== "Pending" && (
                    <div className={styles.statusOverlay}>
                      {asset.status === "Approved" ? <Check size={48} className="text-success" /> : <X size={48} className="text-danger" />}
                    </div>
                  )}
                </div>

                <div className={styles.assetInfo}>
                  <div className={styles.workerInfo}>
                    <User size={14} className="text-tertiary" />
                    <span>{asset.worker}</span>
                    <div className={styles.trustScore} title="Worker Trust Score">
                      T:{asset.trust}
                    </div>
                  </div>
                  <div className={styles.timeInfo}>{asset.time}</div>
                </div>

                {asset.status === "Pending" && (
                  <div className={styles.actionRow}>
                    <button className={styles.rejectBtn} onClick={() => handleReview(i, "Rejected")} title="Reject (R)">
                      <X size={16} /> Reject
                    </button>
                    <button className={styles.approveBtn} onClick={() => handleReview(i, "Approved")} title="Approve (A)">
                      <Check size={16} /> Approve
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Context Sidebar */}
        <div className={styles.contextSidebar}>
          
          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Dynamic Instructions</h3>
            <p className="text-secondary text-sm mb-4">Edit the brief without pausing the campaign. Updates sync instantly to workers.</p>
            <textarea 
              className={styles.instructionEditor} 
              defaultValue="Please take photos of the interior dashboard of modern vehicles (2018 or newer). Ensure the steering wheel and center console are visible."
            />
            <button className={styles.saveBtn}>Update Live Brief</button>
          </div>

          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Quality Auto-Reject Logic</h3>
            <ul className={styles.logicList}>
              <li><ShieldAlert size={14} className="text-warning"/> Low Resolution (&lt;1080p)</li>
              <li><ShieldAlert size={14} className="text-warning"/> Duplicate Image Hash</li>
              <li><ShieldAlert size={14} className="text-warning"/> Missing GPS Metadata</li>
            </ul>
            <button className={styles.secondaryBtnFull}>Configure Logic</button>
          </div>

          <div className={styles.contextCard}>
            <h3 className={styles.cardTitle}>Budget Health</h3>
            <div className={styles.budgetRow}>
              <span>Remaining Escrow</span>
              <strong>$22.50</strong>
            </div>
            <div className={styles.budgetWarning}>
              <Zap size={14} /> Escrow critically low for target volume.
            </div>
            <button className={styles.topUpBtn}>Top Up Campaign Budget</button>
          </div>

        </div>

      </div>
    </div>
  );
}
