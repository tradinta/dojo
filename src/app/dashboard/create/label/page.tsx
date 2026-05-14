"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Type, Image as ImageIcon, Video, Mic, 
  List, SquareDashedBottom, FileText, Plus, X, ShieldCheck
} from "lucide-react";
import styles from "./page.module.css";

const MODALITIES = [
  { id: "text", label: "Text", icon: Type },
  { id: "audio", label: "Audio", icon: Mic },
  { id: "image", label: "Image", icon: ImageIcon },
  { id: "video", label: "Video", icon: Video },
];

const LABEL_TYPES = [
  { id: "categorical", label: "Categorical", icon: List },
  { id: "bounding_box", label: "Bounding Box", icon: SquareDashedBottom },
  { id: "transcription", label: "Transcription", icon: FileText },
];

export default function CreateLabelJob() {
  const [modality, setModality] = useState("image");
  const [labelType, setLabelType] = useState("categorical");
  const [instructions, setInstructions] = useState("");
  const [categories, setCategories] = useState(["Category 1", "Category 2"]);
  const [multiSelect, setMultiSelect] = useState("1");
  const [pay, setPay] = useState(0.10);
  const [totalItems, setTotalItems] = useState(10);
  const [newCat, setNewCat] = useState("");

  const addCategory = () => {
    if (newCat.trim() && categories.length < 8) {
      setCategories([...categories, newCat.trim()]);
      setNewCat("");
    }
  };

  const removeCategory = (idx: number) => {
    setCategories(categories.filter((_, i) => i !== idx));
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.pageHeader}>
        <Link href="/dashboard" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to dashboard
        </Link>
        <h1 className={styles.title}>Create label job</h1>
      </div>

      <div className={styles.layout}>
        
        {/* Main Form */}
        <div className={styles.formSection}>
          <div className={styles.infoBox}>
            <ShieldCheck size={20} className="text-success" />
            <p>
              Request labeling for data. 2 users label per item, if both agree, the label is verified. 
              Otherwise, a 3rd user will be asked to label. If 2/3 agree, the label is verified with those 2. 
              If all attempts fail, you must select the best label or cancel that item.
            </p>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Data modality</h3>
            <div className={styles.cardGrid}>
              {MODALITIES.map(m => {
                const Icon = m.icon;
                return (
                  <button 
                    key={m.id}
                    className={`${styles.selectionCard} ${modality === m.id ? styles.selected : ""}`}
                    onClick={() => setModality(m.id)}
                  >
                    <Icon size={24} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Label type</h3>
            <div className={styles.cardGrid}>
              {LABEL_TYPES.map(l => {
                const Icon = l.icon;
                return (
                  <button 
                    key={l.id}
                    className={`${styles.selectionCard} ${labelType === l.id ? styles.selected : ""}`}
                    onClick={() => setLabelType(l.id)}
                  >
                    <Icon size={24} />
                    <span>{l.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.flexBetween}>
              <h3 className={styles.sectionTitle}>Instructions</h3>
              <span className={`${styles.charCount} ${instructions.length < 30 ? 'text-danger' : 'text-success'}`}>
                {instructions.length} / 30 min chars
              </span>
            </div>
            <textarea 
              className={styles.textarea} 
              placeholder="Tell labelers what to do (≥30 chars)..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>

          {labelType === "categorical" && (
            <div className={styles.section}>
              <div className={styles.flexBetween}>
                <h3 className={styles.sectionTitle}>Categories</h3>
                <span className={styles.charCount}>{categories.length}/8</span>
              </div>
              
              <div className={styles.categoryList}>
                {categories.map((cat, i) => (
                  <div key={i} className={styles.categoryItem}>
                    <span>{cat}</span>
                    <button className={styles.removeCat} onClick={() => removeCategory(i)}><X size={14}/></button>
                  </div>
                ))}
              </div>

              {categories.length < 8 && (
                <div className={styles.addCategoryRow}>
                  <input 
                    type="text" 
                    className={styles.input} 
                    placeholder="New category name"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                  />
                  <button className={styles.addBtn} onClick={addCategory}>
                    <Plus size={16} /> Add category
                  </button>
                </div>
              )}

              <div className={styles.multiSelectSection}>
                <h4 className={styles.subTitle}>How many categories can an item have?</h4>
                <select 
                  className={styles.select}
                  value={multiSelect}
                  onChange={(e) => setMultiSelect(e.target.value)}
                >
                  <option value="1">Exactly one</option>
                  {categories.length >= 2 && <option value="2">Up to 2</option>}
                  {categories.length >= 3 && <option value="3">Up to 3</option>}
                  {categories.length >= 4 && <option value="4">Up to 4</option>}
                </select>
                {categories.length < 3 && (
                  <p className={styles.hint}>Add more categories to allow higher multi-select limits.</p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Sidebar Summary */}
        <div className={styles.summarySidebar}>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Campaign Pricing</h3>
            
            <div className={styles.inputGroup}>
              <label>Pay per finalized item (USD)</label>
              <input 
                type="number" 
                step="0.01" 
                min="0.02" 
                className={styles.input} 
                value={pay}
                onChange={(e) => setPay(parseFloat(e.target.value) || 0)}
              />
              <p className={styles.hint}>Minimum pay: $0.02 per finalized item.</p>
            </div>

            <div className={styles.inputGroup}>
              <label>Total items (≥10)</label>
              <input 
                type="number" 
                min="10" 
                className={styles.input} 
                value={totalItems}
                onChange={(e) => setTotalItems(parseInt(e.target.value) || 0)}
              />
            </div>

            <div className={styles.totalRow}>
              <span>Estimated Budget</span>
              <span className={styles.totalValue}>${(pay * totalItems).toFixed(2)}</span>
            </div>

            <button 
              className={styles.submitBtn}
              disabled={instructions.length < 30 || totalItems < 10 || pay < 0.02 || categories.length === 0}
            >
              Create job
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
