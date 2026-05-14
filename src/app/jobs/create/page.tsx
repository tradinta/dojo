"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Image as ImageIcon,
  DollarSign, Globe, Lock, ShieldCheck, CreditCard, Bitcoin, Zap
} from "lucide-react";
import styles from "./page.module.css";
import Image from "next/image";

const STEPS = ["Basics", "Guidelines", "Limits & Pricing", "Launch"];
const CATEGORIES = ["Objects", "Vehicles", "Art", "Animals", "Places", "Technology", "Other"];

export default function CreateJobWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    category: "Objects",
    instruction: "",
    imageUrl: "",
    pricePerPhoto: 0.15,
    requiredPhotos: 1000,
    limitPerUser: 50,
    limitPerDay: 10
  });

  const updateForm = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const totalBudget = formData.pricePerPhoto * formData.requiredPhotos;

  return (
    <div className={`animate-fade-in ${styles.wizardWrapper}`}>
      
      {/* Top Navbar / Progress */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <Link href="/jobs" className={styles.backLink}>
            <ArrowLeft size={16} /> Cancel
          </Link>
          
          <div className={styles.stepper}>
            {STEPS.map((step, index) => {
              const stepNum = index + 1;
              const isActive = currentStep === stepNum;
              const isPast = currentStep > stepNum;
              
              return (
                <div key={step} className={styles.stepContainer}>
                  <div className={`${styles.stepNode} ${isActive ? styles.activeNode : ''} ${isPast ? styles.pastNode : ''}`}>
                    {isPast ? <CheckCircle2 size={14} /> : stepNum}
                  </div>
                  <span className={`${styles.stepLabel} ${isActive ? styles.activeLabel : ''}`}>{step}</span>
                  {index < STEPS.length - 1 && <div className={`${styles.stepLine} ${isPast ? styles.pastLine : ''}`} />}
                </div>
              );
            })}
          </div>
          
          <div className={styles.saveDraft}>Save Draft</div>
        </div>
      </div>

      <div className={`container ${styles.mainLayout}`}>
        
        {/* LEFT: Wizard Forms */}
        <div className={styles.formColumn}>
          
          {currentStep === 1 && (
            <div className={styles.stepContent}>
              <h2 className="h2">Campaign Basics</h2>
              <p className="text-secondary mb-8">Define what you're looking for so contributors can easily find it.</p>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>Campaign Title</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  placeholder="e.g. Dashboard interiors of modern cars"
                  value={formData.title}
                  onChange={(e) => updateForm("title", e.target.value)}
                />
              </div>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>Category</label>
                <select 
                  className={styles.select}
                  value={formData.category}
                  onChange={(e) => updateForm("category", e.target.value)}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Detailed Instructions</label>
                <textarea 
                  className={styles.textarea} 
                  placeholder="Describe exactly what makes a valid submission..."
                  rows={5}
                  value={formData.instruction}
                  onChange={(e) => updateForm("instruction", e.target.value)}
                />
                <div className={styles.inputHint}>Tip: Be specific about lighting, angles, and what NOT to include.</div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className={styles.stepContent}>
              <h2 className="h2">Reference Media</h2>
              <p className="text-secondary mb-8">Provide an example of a perfect submission.</p>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Example Image URL</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  placeholder="https://..."
                  value={formData.imageUrl}
                  onChange={(e) => updateForm("imageUrl", e.target.value)}
                />
                <div className={styles.inputHint}>For this demo, simply paste an image URL.</div>
              </div>

              {formData.imageUrl && (
                <div className={styles.imagePreviewBox}>
                  <img src={formData.imageUrl} alt="Preview" className={styles.previewImg} />
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className={styles.stepContent}>
              <h2 className="h2">Limits & Pricing</h2>
              <p className="text-secondary mb-8">Set your budget and ensure dataset diversity.</p>

              <div className={styles.grid2}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Total Photos Required</label>
                  <input 
                    type="number" 
                    className={styles.input} 
                    value={formData.requiredPhotos}
                    onChange={(e) => updateForm("requiredPhotos", parseInt(e.target.value) || 0)}
                  />
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Price per Photo (USD)</label>
                  <div className={styles.priceInputWrapper}>
                    <DollarSign size={16} className={styles.priceIcon} />
                    <input 
                      type="number" 
                      step="0.01"
                      className={`${styles.input} ${styles.inputWithIcon}`} 
                      value={formData.pricePerPhoto}
                      onChange={(e) => updateForm("pricePerPhoto", parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.suggestionBox}>
                <Zap size={16} className="text-warning" style={{color:'#F5A623'}} />
                <span>Market rate for <strong>{formData.category}</strong> is typically $0.15 - $0.30.</span>
              </div>

              <div className={styles.grid2} style={{ marginTop: '24px' }}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Max Submissions / User</label>
                  <input 
                    type="number" 
                    className={styles.input} 
                    value={formData.limitPerUser}
                    onChange={(e) => updateForm("limitPerUser", parseInt(e.target.value) || 0)}
                  />
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Daily Limit / User</label>
                  <input 
                    type="number" 
                    className={styles.input} 
                    value={formData.limitPerDay}
                    onChange={(e) => updateForm("limitPerDay", parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className={styles.stepContent}>
              <h2 className="h2">Launch Campaign</h2>
              <p className="text-secondary mb-8">Review your campaign budget and fund it to go live instantly.</p>

              <div className={styles.receipt}>
                <div className={styles.receiptRow}>
                  <span>Target Volume</span>
                  <span>{formData.requiredPhotos.toLocaleString()} photos</span>
                </div>
                <div className={styles.receiptRow}>
                  <span>Price Per Unit</span>
                  <span>${formData.pricePerPhoto.toFixed(2)}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span>Platform Fee (0%)</span>
                  <span>$0.00</span>
                </div>
                <div className={styles.receiptTotal}>
                  <span>Total Budget</span>
                  <span>${totalBudget.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                </div>
              </div>

              <h3 className={styles.payTitle}>Select Payment Method</h3>
              <div className={styles.payGrid}>
                <button className={styles.payBtn}>
                  <CreditCard size={20} /> Pay with Stripe
                </button>
                <button className={styles.payBtnCrypto}>
                  <Bitcoin size={20} /> Pay with Crypto (USDC)
                </button>
              </div>

              <div className={styles.secureNote}>
                <Lock size={14} /> Payments are held in escrow and released automatically upon data verification.
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className={styles.navButtons}>
            {currentStep > 1 ? (
              <button className={styles.secondaryBtn} onClick={() => setCurrentStep(p => p - 1)}>
                Back
              </button>
            ) : <div />}
            
            {currentStep < 4 ? (
              <button className={styles.primaryBtn} onClick={() => setCurrentStep(p => p + 1)}>
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button className={styles.primaryBtn}>
                Launch Campaign <Globe size={16} />
              </button>
            )}
          </div>
          
        </div>

        {/* RIGHT: Live Preview Column */}
        <div className={styles.previewColumn}>
          <div className={styles.previewHeader}>
            <ShieldCheck size={16} className="text-success" /> Live Preview
          </div>
          
          <div className={styles.mockCard}>
            <div className={styles.mockImgContainer}>
              {formData.imageUrl ? (
                <img src={formData.imageUrl} alt="Preview" className={styles.mockImg} />
              ) : (
                <div className={styles.mockImgEmpty}>
                  <ImageIcon size={32} className="text-tertiary" />
                </div>
              )}
            </div>
            
            <div className={styles.mockContent}>
              <div className={styles.mockHeader}>
                <h3 className={styles.mockTitle}>{formData.title || "Campaign Title"}</h3>
                <div className={styles.mockPrice}>${formData.pricePerPhoto.toFixed(2)}</div>
              </div>
              <p className={styles.mockDesc}>{formData.instruction || "Instruction preview will appear here..."}</p>
              
              <div className={styles.mockMeta}>
                <span>0 / {formData.requiredPhotos.toLocaleString()}</span>
                <span>Max {formData.limitPerUser}/user</span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
