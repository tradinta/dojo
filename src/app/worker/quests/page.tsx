"use client";

import Link from "next/link";
import { 
  Search, Filter, SlidersHorizontal, Image as ImageIcon, 
  MessageSquare, Video, Mic, Target, Zap, Clock 
} from "lucide-react";
import styles from "./page.module.css";

const QUESTS = [
  { id: "Q-101", title: "Dashboard interiors of modern cars", type: "Image Collection", reward: "$0.15", unit: "per photo", total: 140, icon: ImageIcon, color: "#3291ff", bg: "rgba(50, 145, 255, 0.1)", tags: ["Easy", "Mobile Camera"] },
  { id: "Q-102", title: "Categorize vehicle types in traffic", type: "Data Labeling", reward: "$0.02", unit: "per label", total: 1200, icon: Target, color: "#b162ff", bg: "rgba(177, 98, 255, 0.1)", tags: ["High Volume", "PC Only"] },
  { id: "Q-103", title: "Record native German speaker phrases", type: "Audio Collection", reward: "$1.50", unit: "per minute", total: 45, icon: Mic, color: "#F5A623", bg: "rgba(245, 166, 35, 0.1)", tags: ["Microphone", "Native"] },
  { id: "Q-104", title: "Sentiment analysis on financial tweets", type: "Text Labeling", reward: "$0.01", unit: "per label", total: 50000, icon: MessageSquare, color: "var(--success-color)", bg: "rgba(48, 164, 108, 0.1)", tags: ["Fast", "Any Device"] },
  { id: "Q-105", title: "Short clips of home appliances", type: "Video Collection", reward: "$2.00", unit: "per video", total: 30, icon: Video, color: "var(--danger-color)", bg: "rgba(229, 72, 77, 0.1)", tags: ["Mobile Camera", "High Pay"] },
  { id: "Q-106", title: "Bounding boxes for pedestrian detection", type: "Data Labeling", reward: "$0.05", unit: "per image", total: 840, icon: Target, color: "#b162ff", bg: "rgba(177, 98, 255, 0.1)", tags: ["PC Only", "Attention"] },
];

export default function QuestBoard() {
  return (
    <div className={`animate-fade-in ${styles.questPage}`}>
      
      <div className={styles.header}>
        <div>
          <h1 className="h1">Quest Board</h1>
          <p className="text-secondary">Browse available data requests and start earning immediately.</p>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.searchBox}>
            <Search size={14} className="text-tertiary" />
            <input type="text" placeholder="Search quests..." />
          </div>
          <button className={styles.filterBtn}><Filter size={14} /> Modality</button>
          <button className={styles.filterBtn}><SlidersHorizontal size={14} /> Sort</button>
        </div>
      </div>

      <div className={styles.tabs}>
        <button className={`${styles.tab} ${styles.activeTab}`}>All Quests</button>
        <button className={styles.tab}>Recommended for You <Zap size={12} className="text-warning" /></button>
        <button className={styles.tab}>Image & Video</button>
        <button className={styles.tab}>Text & Audio</button>
      </div>

      <div className={styles.questGrid}>
        {QUESTS.map((quest) => {
          const Icon = quest.icon;
          return (
            <div key={quest.id} className={styles.questCard}>
              <div className={styles.questTop}>
                <div className={styles.questIconWrapper} style={{ backgroundColor: quest.bg, color: quest.color }}>
                  <Icon size={20} />
                </div>
                <div className={styles.badgeWrapper}>
                  {quest.tags.map(tag => (
                    <span key={tag} className={styles.questTag}>{tag}</span>
                  ))}
                </div>
              </div>
              
              <h3 className={styles.questTitle}>{quest.title}</h3>
              
              <div className={styles.questDetails}>
                <div className={styles.detailRow}>
                  <span className="text-tertiary">Type</span>
                  <span className="text-secondary font-medium">{quest.type}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className="text-tertiary">Availability</span>
                  <span className="text-secondary font-medium flex items-center gap-1"><Clock size={12}/> {quest.total} items left</span>
                </div>
              </div>
              
              <div className={styles.questFooter}>
                <div className={styles.rewardBlock}>
                  <span className={styles.rewardAmount}>{quest.reward}</span>
                  <span className={styles.rewardUnit}>{quest.unit}</span>
                </div>
                <Link href={`/worker/quests/${quest.id}`} className={styles.startBtn}>Accept Quest</Link>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
