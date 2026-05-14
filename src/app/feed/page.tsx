"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Calendar, Banknote, Search, Heart, ChevronLeft, ChevronRight, 
  Check, Image as ImageIcon, Video, Mic, MessageSquare, Target,
  ArrowDownWideNarrow, X, Layers
} from "lucide-react";
import styles from "./page.module.css";
import { MOCK_JOBS, MODALITY_META, type DataModality } from "@/lib/data";
import { Skeleton } from "@/components/Skeleton";

const MODALITIES = ["All", "photo", "video", "audio", "text", "label"] as const;
const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_desc", label: "Highest Pay" },
  { value: "progress_desc", label: "Most Progress" },
];
const ITEMS_PER_PAGE = 9;

const MODALITY_ICONS: Record<DataModality, typeof ImageIcon> = {
  photo: ImageIcon,
  video: Video,
  audio: Mic,
  text: MessageSquare,
  label: Target,
};

export default function FeedPage() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalityFilter, setModalityFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [searchQuery, modalityFilter, sortBy, currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
      if (e.key === 'Escape') {
        (document.activeElement as HTMLElement)?.blur();
        setSortOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close sort dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) { newSet.delete(id); showToast("Removed from saved"); }
      else { newSet.add(id); showToast("Saved"); }
      return newSet;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredJobs = useMemo(() => {
    let result = [...MOCK_JOBS];
    if (modalityFilter !== "All") result = result.filter(j => j.modality === modalityFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(j => j.title.toLowerCase().includes(q) || j.instruction.toLowerCase().includes(q));
    }
    if (sortBy === "price_desc") result.sort((a, b) => b.pricePerItem - a.pricePerItem);
    else if (sortBy === "progress_desc") result.sort((a, b) => (b.collectedItems / b.requiredItems) - (a.collectedItems / a.requiredItems));
    return result;
  }, [searchQuery, modalityFilter, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const activeFiltersCount = (modalityFilter !== "All" ? 1 : 0) + (searchQuery ? 1 : 0);

  const clearAllFilters = () => {
    setSearchQuery("");
    setModalityFilter("All");
    setSortBy("newest");
    setCurrentPage(1);
  };

  return (
    <div className={`container animate-fade-in`}>
      {toastMessage && (
        <div className={styles.toast}>
          <Check size={16} className="text-success" />
          {toastMessage}
        </div>
      )}

      <div className={styles.header}>
        <div>
          <h1 className="h1">Browse Requests</h1>
          <p className="text-secondary">Explore open requests for photos, video, audio, text, and labeling from people around the world.</p>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          FILTER TOOLBAR
          ═══════════════════════════════════════════ */}
      <div className={styles.filterToolbar}>

        {/* ROW 1: Search + Sort */}
        <div className={styles.searchRow}>
          <div className={`${styles.searchWrapper} ${searchFocused ? styles.searchFocused : ""}`}>
            <Search size={16} className={styles.searchIcon} />
            <input
              id="search-input"
              type="text"
              placeholder="Search requests..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            {searchQuery ? (
              <button 
                className={styles.searchClear}
                onClick={() => { setSearchQuery(""); setCurrentPage(1); }}
              >
                <X size={14} />
              </button>
            ) : (
              <kbd className={styles.searchKbd}>/</kbd>
            )}
          </div>

          <div className={styles.sortControl} ref={sortRef}>
            <button 
              className={`${styles.sortBtn} ${sortOpen ? styles.sortBtnOpen : ""}`}
              onClick={() => setSortOpen(!sortOpen)}
            >
              <ArrowDownWideNarrow size={15} />
              <span>{SORT_OPTIONS.find(s => s.value === sortBy)?.label}</span>
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div 
                  className={styles.sortDropdown}
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      className={`${styles.sortOption} ${sortBy === opt.value ? styles.sortOptionActive : ""}`}
                      onClick={() => { setSortBy(opt.value); setSortOpen(false); setCurrentPage(1); }}
                    >
                      <span>{opt.label}</span>
                      {sortBy === opt.value && <Check size={14} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ROW 2: Modality Tabs */}
        <div className={styles.modalityRow}>
          <div className={styles.modalityScroll}>
            {MODALITIES.map((m) => {
              const isActive = modalityFilter === m;
              const Icon = m === "All" ? Layers : MODALITY_ICONS[m as DataModality];
              const meta = m === "All" ? null : MODALITY_META[m as DataModality];
              const count = m === "All" 
                ? MOCK_JOBS.length 
                : MOCK_JOBS.filter(j => j.modality === m).length;
              return (
                <button
                  key={m}
                  className={`${styles.modalityTab} ${isActive ? styles.modalityActive : ""}`}
                  onClick={() => { setModalityFilter(m); setCurrentPage(1); }}
                  style={isActive && meta ? { '--tab-color': meta.color } as React.CSSProperties : undefined}
                >
                  <Icon size={16} className={styles.modalityIcon} />
                  <span className={styles.modalityLabel}>{m === "All" ? "All" : meta?.label}</span>
                  <span className={styles.modalityCount}>{count}</span>
                  {isActive && (
                    <motion.div 
                      className={styles.modalityIndicator}
                      layoutId="modality-indicator"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      style={meta ? { background: meta.color } : undefined}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* RESULTS SUMMARY */}
        <div className={styles.resultsSummary}>
          <span>{filteredJobs.length} request{filteredJobs.length !== 1 ? "s" : ""}</span>
          {activeFiltersCount > 0 && (
            <button className={styles.clearFilters} onClick={clearAllFilters}>
              <X size={12} />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CONTENT GRID
          ═══════════════════════════════════════════ */}
      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: Math.min(ITEMS_PER_PAGE, 6) }).map((_, i) => (
            <div key={i} className={styles.card}>
              <Skeleton className={styles.skeletonImage} />
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <Skeleton style={{ width: '60%', height: '24px' }} />
                  <Skeleton style={{ width: '80px', height: '32px', borderRadius: '6px' }} />
                </div>
                <Skeleton style={{ width: '100%', height: '16px', marginTop: '8px' }} />
                <Skeleton style={{ width: '80%', height: '16px', marginTop: '8px' }} />
                <Skeleton style={{ width: '100%', height: '8px', marginTop: '32px' }} />
              </div>
            </div>
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className={styles.emptyState}>
          <Search size={48} className="text-tertiary" />
          <h3 className="h2" style={{ marginTop: '16px' }}>No requests found</h3>
          <p className="text-secondary">Try adjusting your search or filters.</p>
          <button className={styles.emptyReset} onClick={clearAllFilters}>Reset all filters</button>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {paginatedJobs.map((job) => {
              const isBookmarked = bookmarks.has(job.id);
              const meta = MODALITY_META[job.modality];
              const ModalityIcon = MODALITY_ICONS[job.modality];
              return (
                <Link href={`/task/${job.id}`} key={job.id} className={styles.card}>
                  <div className={styles.imageContainer}>
                    <Image
                      src={job.imageUrl}
                      alt={job.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={styles.cardImage}
                    />
                    <div className={styles.imageOverlay}>
                      <button
                        className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarked : ""}`}
                        onClick={(e) => toggleBookmark(e, job.id)}
                        title={isBookmarked ? "Remove" : "Save"}
                      >
                        <Heart size={18} fill={isBookmarked ? "currentColor" : "none"} />
                      </button>
                      <div className={styles.tagsContainer}>
                        <span
                          className={styles.modalityBadge}
                          style={{ background: meta.bg, color: meta.color, borderColor: `${meta.color}33` }}
                        >
                          <ModalityIcon size={12} />
                          {meta.label}
                        </span>
                        {job.tags?.map(tag => (
                          <span key={tag} className={styles.imageTag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <div className={styles.cardHeader}>
                      <h2 className={styles.title} title={job.title}>{job.title}</h2>
                      <div className={styles.priceTag}>
                        ${job.pricePerItem.toFixed(2)} <span className={styles.priceUnit}>/ {job.unitLabel}</span>
                      </div>
                    </div>

                    <p className={styles.instruction}>{job.instruction}</p>

                    <div className={styles.progressSection}>
                      <div className={styles.progressLabels}>
                        <span className={styles.progressText}>
                          {job.collectedItems.toLocaleString()} / {job.requiredItems.toLocaleString()} collected
                        </span>
                        <span className={styles.progressPercentage}>
                          {Math.round((job.collectedItems / job.requiredItems) * 100)}%
                        </span>
                      </div>
                      <div className={styles.progressBar}>
                        <div
                          className={styles.progressFill}
                          style={{
                            width: `${(job.collectedItems / job.requiredItems) * 100}%`,
                            background: meta.color,
                          }}
                        />
                      </div>
                    </div>

                    <div className={styles.statsGrid}>
                      <div className={styles.stat} title={`Limit: ${job.limitPerUser} per user`}>
                        <Users size={14} className="text-tertiary" />
                        <span className={styles.statValue}>{job.limitPerUser} max / user</span>
                      </div>
                      <div className={styles.stat} title={`Limit: ${job.limitPerDay} per day`}>
                        <Calendar size={14} className="text-tertiary" />
                        <span className={styles.statValue}>{job.limitPerDay} max / day</span>
                      </div>
                      <div className={styles.stat} title={`Total paid out to date`}>
                        <Banknote size={14} className="text-tertiary" />
                        <span className={styles.statValue}>${job.totalPaidOut.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} paid out</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageButton}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={18} />
              </button>
              <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                className={styles.pageButton}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
