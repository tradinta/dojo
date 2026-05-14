"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronLeft, UploadCloud, Info, AlertCircle, 
  CheckCircle2, XCircle, Camera, AlertTriangle
} from "lucide-react";
import styles from "./page.module.css";

export default function ExecutionStudio({ params }: { params: { id: string } }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Mock upload
      setUploadedFile(URL.createObjectURL(e.dataTransfer.files[0]));
    }
  };

  const handleSimulateSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      window.location.href = '/worker/submissions';
    }, 1500);
  };

  return (
    <div className={`animate-fade-in ${styles.studioPage}`}>
      
      {/* HEADER */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/worker/quests" className={styles.backBtn}>
            <ChevronLeft size={16} /> Back
          </Link>
          <div>
            <div className={styles.breadcrumbs}>Data Collection <span className={styles.dot}/> Image</div>
            <h1 className="h2">Dashboard interiors of modern cars</h1>
          </div>
        </div>
        
        <div className={styles.payoutBadge}>
          <div className={styles.payoutLabel}>Reward per valid item</div>
          <div className={styles.payoutAmount}>$0.15</div>
        </div>
      </div>

      <div className={styles.mainLayout}>
        
        {/* INSTRUCTIONS PANEL */}
        <div className={styles.instructionsPanel}>
          <div className={styles.panelHeader}>
            <Info size={16} className="text-primary"/> 
            <h3>Briefing & Guidelines</h3>
          </div>
          
          <div className={styles.guidelineContent}>
            <p className="text-secondary mb-4">
              We are collecting high-resolution photos of car dashboard interiors (specifically the steering wheel, speedometer, and center console). These will be used to train autonomous driving AI.
            </p>
            
            <h4 className={styles.subHeading}>Requirements:</h4>
            <ul className={styles.requirementList}>
              <li><CheckCircle2 size={14} className="text-success"/> Car must be model year 2018 or newer.</li>
              <li><CheckCircle2 size={14} className="text-success"/> Photo must be taken from the driver's perspective.</li>
              <li><CheckCircle2 size={14} className="text-success"/> Good lighting, strictly no blur.</li>
              <li><XCircle size={14} className="text-danger"/> No people or faces visible in the frame.</li>
            </ul>

            <h4 className={styles.subHeading}>Examples:</h4>
            <div className={styles.exampleGrid}>
              <div className={styles.exampleCard}>
                <div className={styles.exampleImgWrapper}>
                  <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=300&q=80" alt="Good" className={styles.exampleImg}/>
                  <div className={`${styles.exampleBadge} ${styles.badgeGood}`}><CheckCircle2 size={12}/> Good</div>
                </div>
              </div>
              <div className={styles.exampleCard}>
                <div className={styles.exampleImgWrapper}>
                  <img src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=300&q=80" alt="Bad" className={styles.exampleImg} style={{filter: 'blur(3px)'}}/>
                  <div className={`${styles.exampleBadge} ${styles.badgeBad}`}><XCircle size={12}/> Too Blurry</div>
                </div>
              </div>
            </div>
            
            <div className={styles.warningBox}>
              <AlertTriangle size={14} className="text-warning"/>
              <span>Submitting invalid data 3 times will result in a temporary ban from this quest.</span>
            </div>
          </div>
        </div>

        {/* UPLOAD STUDIO */}
        <div className={styles.uploadStudio}>
          <div className={styles.panelHeader}>
            <Camera size={16} className="text-primary"/> 
            <h3>Your Submission</h3>
          </div>

          {!uploadedFile ? (
            <div 
              className={`${styles.dropzone} ${dragActive ? styles.dropzoneActive : ""}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className={styles.dropzoneInner}>
                <div className={styles.uploadIcon}><UploadCloud size={32} /></div>
                <h3 className={styles.dropTitle}>Click or drag to upload</h3>
                <p className={styles.dropDesc}>JPEG, PNG up to 10MB (Min 1080p)</p>
                
                <div className={styles.mobileCameraBtn}>
                  <Camera size={16} /> Take Photo Now
                </div>
              </div>
              <input type="file" className={styles.fileInput} accept="image/*" onChange={(e) => {
                if(e.target.files && e.target.files[0]) setUploadedFile(URL.createObjectURL(e.target.files[0]));
              }} />
            </div>
          ) : (
            <div className={styles.previewContainer}>
              <img src={uploadedFile} alt="Preview" className={styles.previewImage} />
              <button className={styles.removeBtn} onClick={() => setUploadedFile(null)}><XCircle size={16}/> Remove</button>
            </div>
          )}

          {/* Validation & Submit */}
          <div className={styles.submitArea}>
            <div className={styles.validationChecks}>
              <div className={styles.checkItem}>
                <CheckCircle2 size={14} className={uploadedFile ? "text-success" : "text-tertiary"} />
                <span className={uploadedFile ? "text-primary" : "text-tertiary"}>Image Uploaded</span>
              </div>
              <div className={styles.checkItem}>
                <CheckCircle2 size={14} className={uploadedFile ? "text-success" : "text-tertiary"} />
                <span className={uploadedFile ? "text-primary" : "text-tertiary"}>Resolution Check (&gt;1080p)</span>
              </div>
              <div className={styles.checkItem}>
                <CheckCircle2 size={14} className={uploadedFile ? "text-success" : "text-tertiary"} />
                <span className={uploadedFile ? "text-primary" : "text-tertiary"}>EXIF Data Present</span>
              </div>
            </div>
            
            <button 
              className={styles.submitBtn} 
              disabled={!uploadedFile || isSubmitting}
              onClick={handleSimulateSubmit}
            >
              {isSubmitting ? "Uploading Securely..." : "Submit for $0.15"}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
