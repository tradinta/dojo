"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, UploadCloud, CheckCircle2, Image as ImageIcon, Share, Heart, Check, 
  Maximize2, X, ShieldCheck, Clock, FileImage, 
  Info, Activity, Smartphone, Camera, BarChart3, Trophy, Globe,
  Video, Mic, MessageSquare, Target, FileText,
  Ban, MapPin, Star, Timer, OctagonX, Languages, MapPinOff, Hourglass, ClipboardCheck
} from "lucide-react";
import styles from "./page.module.css";
import { useParams } from "next/navigation";
import { MOCK_JOBS, MODALITY_META, type DataModality } from "@/lib/data";
import { ImageViewer } from "@/components/ImageViewer";

const MODALITY_ICONS: Record<DataModality, typeof ImageIcon> = {
  photo: Camera,
  video: Video,
  audio: Mic,
  text: FileText,
  label: Target,
};

export default function TaskPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : null;
  const job = MOCK_JOBS.find(j => j.id === id);
  
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState("instructions");
  const [textInput, setTextInput] = useState("");

  if (!job) {
    return <div className="container animate-fade-in"><div className={styles.header}><h1>Task not found</h1></div></div>;
  }

  const meta = MODALITY_META[job.modality];
  const ModalityIcon = MODALITY_ICONS[job.modality];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 10;
      });
    }, 100);
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
    if (files.length <= 1) setUploadProgress(0);
  };

  const globalProgress = (job.collectedItems / job.requiredItems) * 100;

  // Determine accepted file types for the upload input
  const acceptMap: Record<DataModality, string> = {
    photo: "image/*",
    video: "video/*",
    audio: "audio/*",
    text: ".txt,.md",
    label: ".json",
  };

  // Whether this modality uses file upload or a text input
  const usesTextInput = job.modality === "text";

  return (
    <div className={`animate-fade-in ${styles.pageWrapper}`}>
      {toastMessage && (
        <div className={styles.toast}>
          <Check size={16} className="text-success" />
          {toastMessage}
        </div>
      )}

      <ImageViewer isOpen={isViewerOpen} onClose={() => setIsViewerOpen(false)} src={job.imageUrl} alt="Example" />

      {/* Top Navigation Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.breadcrumbs}>
            <Link href="/feed" className={styles.backLink}><ArrowLeft size={16}/> Back</Link>
            <span className={styles.divider}>/</span>
            <span className="text-secondary">{job.category}</span>
            <span className={styles.divider}>/</span>
            <span className="text-primary font-medium">{job.title}</span>
          </div>
          <div className={styles.topActions}>
            <div className={styles.statusBadge} style={{ background: meta.bg, color: meta.color, borderColor: `${meta.color}44` }}>
              <ModalityIcon size={12} />
              {meta.label}
            </div>
            <div className={styles.statusBadge}><span className={styles.pulseDot}/> Active</div>
            <button className={styles.iconBtn} onClick={() => showToast("Copied!")} title="Share"><Share size={14} /></button>
            <button className={`${styles.iconBtn} ${bookmarked ? styles.activeIcon : ''}`} onClick={() => setBookmarked(!bookmarked)}>
              <Heart size={14} fill={bookmarked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      <div className={`container ${styles.mainContainer}`}>
        
        {/* Title Header */}
        <div className={styles.titleHeader}>
          <h1 className={styles.pageTitle}>{job.title}</h1>
          <div className={styles.titleMeta}>
            <span className={styles.metaBadge}>ID: {job.id.toUpperCase()}</span>
            <span className={styles.metaBadge}><Clock size={12}/> Expires in 3d 14h</span>
            <span className={styles.metaBadge}><Globe size={12}/> Global</span>
          </div>
        </div>

        {/* 3-COLUMN DENSE LAYOUT */}
        <div className={styles.grid3Col}>
          
          {/* COLUMN 1: Requester & Requirements */}
          <div className={styles.columnLeft}>
            
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>Requester</h3>
              <div className={styles.requesterCard}>
                <div className={styles.avatarPlaceholder}>OD</div>
                <div>
                  <div className={styles.requesterName}>OpenDojo Operations</div>
                  <div className={styles.verifiedTag}><ShieldCheck size={12}/> Verified</div>
                </div>
              </div>
              <div className={styles.requesterStats}>
                <div><div className={styles.statVal}>98%</div><div className={styles.statLbl}>Approval</div></div>
                <div><div className={styles.statVal}>124k</div><div className={styles.statLbl}>Paid</div></div>
                <div><div className={styles.statVal}>4.9</div><div className={styles.statLbl}>Rating</div></div>
              </div>
            </div>

            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>Requirements</h3>
              <ul className={styles.reqList}>
                {job.requirements.map((req, i) => (
                  <li key={i}><CheckCircle2 size={14} className="text-success"/><span>{req}</span></li>
                ))}
              </ul>
              <div className={styles.formatBox}>
                Accepted Formats: <strong>{job.acceptedFormats}</strong><br/>
                Max Size: <strong>{job.maxFileSize}</strong>
              </div>
            </div>

            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>Quality Rubric</h3>
              <div className={styles.rubricTable}>
                {job.modality === "photo" && (
                  <>
                    <div className={styles.rRow}><span>Lighting</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Sharpness</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Context</span> <span style={{color:'#F5A623'}}>Medium</span></div>
                  </>
                )}
                {job.modality === "audio" && (
                  <>
                    <div className={styles.rRow}><span>Clarity</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Background Noise</span> <span className="text-success">Must be minimal</span></div>
                    <div className={styles.rRow}><span>Duration</span> <span style={{color:'#F5A623'}}>Within range</span></div>
                  </>
                )}
                {job.modality === "video" && (
                  <>
                    <div className={styles.rRow}><span>Stability</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Resolution</span> <span className="text-success">Min 720p</span></div>
                    <div className={styles.rRow}><span>Duration</span> <span style={{color:'#F5A623'}}>Within range</span></div>
                  </>
                )}
                {job.modality === "text" && (
                  <>
                    <div className={styles.rRow}><span>Originality</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Word Count</span> <span className="text-success">Within range</span></div>
                    <div className={styles.rRow}><span>Grammar</span> <span style={{color:'#F5A623'}}>Medium</span></div>
                  </>
                )}
                {job.modality === "label" && (
                  <>
                    <div className={styles.rRow}><span>Accuracy</span> <span className="text-success">Crucial</span></div>
                    <div className={styles.rRow}><span>Coverage</span> <span className="text-success">All objects</span></div>
                    <div className={styles.rRow}><span>Box Tightness</span> <span style={{color:'#F5A623'}}>Important</span></div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* COLUMN 2: Instructions, Media & Activity */}
          <div className={styles.columnMiddle}>
            
            {/* Example Image */}
            <div className={styles.exampleWrapper} onClick={() => setIsViewerOpen(true)}>
              <Image src={job.imageUrl} alt="Example" fill className={styles.exampleImg} />
              <div className={styles.expandOverlay}><Maximize2 size={24} /> View Reference</div>
            </div>

            {/* Tabbed Content */}
            <div className={styles.tabsContainer}>
              <div className={styles.tabsList}>
                <button className={`${styles.tabBtn} ${activeTab === 'instructions' ? styles.activeTabBtn : ''}`} onClick={() => setActiveTab('instructions')}>Instructions</button>
                <button className={`${styles.tabBtn} ${activeTab === 'changelog' ? styles.activeTabBtn : ''}`} onClick={() => setActiveTab('changelog')}>Changelog</button>
                <button className={`${styles.tabBtn} ${activeTab === 'discussions' ? styles.activeTabBtn : ''}`} onClick={() => setActiveTab('discussions')}>Discussions (12)</button>
              </div>
              
              <div className={styles.tabPanel}>
                {activeTab === 'instructions' && (
                  <div className={styles.instructionText}>
                    <p>{job.instruction}</p>
                    <h4 className={styles.subHeading}>Detailed Breakdown:</h4>
                    {job.modality === "photo" && <p>Ensure that the subject is centered and clearly visible. Background noise should be minimal, and the image must be taken in natural daylight if possible. Flash photography is discouraged as it creates unnatural reflections.</p>}
                    {job.modality === "audio" && <p>Find a quiet room with minimal echo. Hold your phone at arm&apos;s length. Speak clearly at a conversational volume. State your language and region before saying the phrase. One recording per submission.</p>}
                    {job.modality === "video" && <p>Hold your phone at chest height in landscape orientation. Walk at a normal pace. Do not narrate or speak during the recording. Ensure the lens is clean before filming. Aim for exactly 60 seconds.</p>}
                    {job.modality === "text" && <p>Write in your own words. Do not copy from the internet or use AI text generators. We are looking for authentic, personal perspectives. Minor spelling or grammar mistakes are acceptable — honesty matters more than polish.</p>}
                    {job.modality === "label" && <p>Use the annotation tool to draw tight bounding boxes around each object. Select the correct label from the dropdown. Make sure no object in the frame is left unlabeled. Overlapping boxes are acceptable for occluded objects.</p>}
                  </div>
                )}
                {activeTab === 'changelog' && (
                  <div className={styles.changelogList}>
                    <div className={styles.logItem}><span className={styles.logDate}>Oct 24</span> <span className={styles.logDesc}>Task launched.</span></div>
                    <div className={styles.logItem}><span className={styles.logDate}>Oct 25</span> <span className={styles.logDesc}>Updated requirements for clarity.</span></div>
                  </div>
                )}
                {activeTab === 'discussions' && (
                  <div className={styles.emptyDiscussion}>Discussions are closed for this task.</div>
                )}
              </div>
            </div>

            {/* Activity Graph */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <h3 className={styles.panelTitle}>Submission Activity (7 days)</h3>
                <BarChart3 size={16} className="text-tertiary" />
              </div>
              <div className={styles.graphMock}>
                <div className={styles.bar} style={{height: '30%'}}></div>
                <div className={styles.bar} style={{height: '50%'}}></div>
                <div className={styles.bar} style={{height: '80%'}}></div>
                <div className={styles.bar} style={{height: '60%'}}></div>
                <div className={styles.bar} style={{height: '100%', background: meta.color}}></div>
                <div className={styles.bar} style={{height: '40%'}}></div>
                <div className={styles.bar} style={{height: '70%'}}></div>
              </div>
            </div>

            {/* Live Activity Feed */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <h3 className={styles.panelTitle}>Live Feed</h3>
                <Activity size={16} className="text-tertiary" />
              </div>
              <div className={styles.feedList}>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot}/> <strong>User_492</strong> submitted 5 {job.unitLabel}s <span className={styles.feedTime}>2m ago</span>
                </div>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot}/> <strong>AlexD</strong> earned ${ (job.pricePerItem * 2).toFixed(2) } <span className={styles.feedTime}>15m ago</span>
                </div>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot}/> <strong>DataBot</strong> verified 120 submissions <span className={styles.feedTime}>1h ago</span>
                </div>
              </div>
            </div>

          </div>

          {/* COLUMN 3: Submit Action & Global Stats */}
          <div className={styles.columnRight}>
            
            {/* THE ACTION CARD */}
            <div className={styles.actionCard}>
              <div className={styles.priceHero}>
                <div className={styles.priceNum}>${job.pricePerItem.toFixed(2)}</div>
                <div className={styles.priceDenom}>/ approved {job.unitLabel}</div>
              </div>

              {/* REJECTION GATE */}
              {(() => {
                // Each task gets a unique rejection reason for demo purposes
                const rejections: Record<string, { icon: React.ReactNode; title: string; desc: string; severity: "error" | "warning" | "info" }> = {
                  "task-1": {
                    icon: <Ban size={18} />,
                    title: "Daily limit reached",
                    desc: "You've already submitted 100 photos today for this request. Your quota resets in 6h 23m.",
                    severity: "warning",
                  },
                  "task-2": {
                    icon: <MapPin size={18} />,
                    title: "Region restricted",
                    desc: "This request is only available to contributors located in North Korea. Your detected region (US) is not eligible.",
                    severity: "error",
                  },
                  "task-3": {
                    icon: <Star size={18} />,
                    title: "Trust score too low",
                    desc: "This request requires a minimum trust score of 99. Your current score is 98. Complete 3 more approved submissions to qualify.",
                    severity: "warning",
                  },
                  "task-4": {
                    icon: <Timer size={18} />,
                    title: "Not available for new accounts",
                    desc: "Your account is less than 7 days old. New accounts must complete at least 10 approved tasks before accessing high-volume requests.",
                    severity: "info",
                  },
                  "task-5": {
                    icon: <OctagonX size={18} />,
                    title: "Temporarily suspended from Tier 2 jobs",
                    desc: "Your recent rejection rate (23%) on Tier 2 requests exceeded the 15% threshold. You're restricted for 48h. Try Tier 1 requests in the meantime.",
                    severity: "error",
                  },
                  "task-6": {
                    icon: <Languages size={18} />,
                    title: "Language not eligible",
                    desc: "This request needs speakers of languages not yet covered. Your registered language (English) already has 500+ submissions.",
                    severity: "info",
                  },
                  "task-7": {
                    icon: <MapPinOff size={18} />,
                    title: "Campaign quota filled for your region",
                    desc: "This request has received enough submissions from your area (Western Europe). Remaining slots are reserved for underrepresented regions.",
                    severity: "warning",
                  },
                  "task-8": {
                    icon: <Hourglass size={18} />,
                    title: "Cooldown active",
                    desc: "You submitted a response to this request 22 hours ago. There is a 24-hour cooldown between text submissions. Try again in 2h 14m.",
                    severity: "info",
                  },
                  "task-9": {
                    icon: <ClipboardCheck size={18} />,
                    title: "Qualification test required",
                    desc: "This labeling request requires passing a 10-question qualification exam first. You haven't completed it yet.",
                    severity: "warning",
                  },
                };

                const rejection = rejections[job.id] || rejections["task-1"];
                const severityColors = {
                  error: { bg: "rgba(229, 72, 77, 0.08)", border: "rgba(229, 72, 77, 0.25)", text: "#e5484d" },
                  warning: { bg: "rgba(245, 166, 35, 0.08)", border: "rgba(245, 166, 35, 0.25)", text: "#F5A623" },
                  info: { bg: "rgba(50, 145, 255, 0.08)", border: "rgba(50, 145, 255, 0.25)", text: "#3291ff" },
                };
                const colors = severityColors[rejection.severity];

                return (
                  <div className={styles.rejectionGate}>
                    <div 
                      className={styles.rejectionBanner}
                      style={{ background: colors.bg, borderColor: colors.border }}
                    >
                      <div className={styles.rejectionIcon}>{rejection.icon}</div>
                      <div className={styles.rejectionBody}>
                        <div className={styles.rejectionTitle} style={{ color: colors.text }}>{rejection.title}</div>
                        <div className={styles.rejectionDesc}>{rejection.desc}</div>
                      </div>
                    </div>

                    {/* Disabled submit area */}
                    <div className={styles.disabledOverlay}>
                      {usesTextInput ? (
                        <div className={styles.textSubmitArea}>
                          <textarea 
                            className={styles.textArea}
                            placeholder={`Write your ${job.unitLabel} here...`}
                            disabled
                            rows={4}
                          />
                          <button className={styles.submitBtn} disabled>
                            Submissions blocked
                          </button>
                        </div>
                      ) : (
                        <div className={styles.dropzone} style={{ cursor: "not-allowed" }}>
                          <UploadCloud size={24} className="text-tertiary" />
                          <div style={{ color: "var(--text-tertiary)", fontWeight: 600, fontSize: "0.875rem" }}>Submissions blocked</div>
                          <div style={{ color: "var(--text-tertiary)", fontSize: "0.75rem", marginTop: 4 }}>{job.acceptedFormats}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              <div className={styles.limitsBox}>
                <div className={styles.limitRow}>
                  <span>Daily Quota</span>
                  <span className="font-semibold">{job.id === "task-1" ? `${job.limitPerDay} / ${job.limitPerDay}` : `0 / ${job.limitPerDay}`}</span>
                </div>
                <div className={styles.limitRow}>
                  <span>Total Quota</span>
                  <span className="font-semibold">0 / {job.limitPerUser}</span>
                </div>
              </div>
            </div>

            {/* Campaign Progress Widget */}
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>Campaign Progress</h3>
              <div className={styles.progVals}>
                <span>{job.collectedItems.toLocaleString()} collected</span>
                <span>{job.requiredItems.toLocaleString()} goal</span>
              </div>
              <div className={styles.bigProgBar}><div style={{width:`${globalProgress}%`, background: meta.color}}/></div>
              <div className={styles.payoutText}>
                Total paid out: <strong className="text-primary">${job.totalPaidOut.toLocaleString()}</strong>
              </div>
            </div>

            {/* Trust Score Widget */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <h3 className={styles.panelTitle}>Your Trust Score</h3>
                <Info size={14} className="text-tertiary" />
              </div>
              <div className={styles.trustScore}>
                <div className={styles.scoreNum}>98</div>
                <div className={styles.scoreDesc}>Excellent. You have high priority for review.</div>
              </div>
            </div>

            {/* Leaderboard Widget */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <h3 className={styles.panelTitle}>Top Contributors</h3>
                <Trophy size={14} className="text-warning" style={{color:'#F5A623'}} />
              </div>
              <div className={styles.leaderboard}>
                <div className={styles.lbRow}><span>1. DataMaster</span> <span>$450.00</span></div>
                <div className={styles.lbRow}><span>2. Sarah_J</span> <span>$320.50</span></div>
                <div className={styles.lbRow}><span>3. User_881</span> <span>$210.00</span></div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
