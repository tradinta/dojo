"use client";

import { useState, useMemo } from "react";
import { 
  Trophy, Medal, TrendingUp, ChevronLeft, ChevronRight,
  Image as ImageIcon, Video, Mic, MessageSquare, Target,
  Crown, Flame, Zap, Star, ArrowUpRight, ArrowDownRight, Minus
} from "lucide-react";
import { motion } from "framer-motion";
import styles from "./page.module.css";
import { MODALITY_META, type DataModality } from "@/lib/data";

// Generate 120 mock contributors
const NAMES = [
  "Aiko_T", "Santiago.R", "FotoMeister", "LensQueen", "DataNomad", "PriyaV",
  "CaptureKing", "MariaLuz", "PixelPilot", "SoundWave", "StoryTeller_K", "ZoomLens",
  "AfricanEye", "NordicShot", "MidnightCam", "VoiceBox", "TextCraft", "LabelPro",
  "StreetSnap", "WideAngle", "OceanView", "DesertFox", "CityWalk", "RuralLens",
  "AccentAce", "WordSmith", "BoxMaster", "FrameHunt", "SkyShot", "EarthTone",
  "MorningStar", "NightOwl", "CloudChase", "SunsetRun", "RiverFlow", "MountainHigh",
  "TrainSpot", "FoodieShot", "AlleyWalk", "MarketDay", "PortraitPro", "AnimalEye",
  "TechSnap", "VintageLen", "NeonNight", "GoldenHour", "BlueSky", "RedDust",
  "GreenField", "SilverLake", "CopperTone", "IronWill", "SteelFocus", "BronzeAge",
  "QuickDraw", "SharpEye", "ClearVoice", "BoldText", "SmartLabel", "DeepFocus",
  "Sahara_K", "Tokyo_M", "Berlin_J", "Lagos_A", "Lima_C", "Oslo_N",
  "Cairo_F", "Delhi_P", "Seoul_H", "Sydney_W", "Toronto_L", "Nairobi_B",
  "Munich_D", "Lisbon_S", "Jakarta_R", "Bangkok_T", "Dubai_Q", "Moscow_V",
  "Paris_G", "London_E", "NewYork_Z", "SaoPaulo_I", "Mexico_U", "Buenos_O",
  "Manila_X", "Hanoi_Y", "Dhaka_AA", "Karachi_AB", "Lagos_AC", "Accra_AD",
  "Kinshasa_AE", "Addis_AF", "Tunis_AG", "Rabat_AH", "Dakar_AI", "Bogota_AJ",
  "Quito_AK", "Lima_AL", "Santiago_AM", "Havana_AN", "Kabul_AO", "Baku_AP",
  "Tbilisi_AQ", "Yerevan_AR", "Minsk_AS", "Kyiv_AT", "Warsaw_AU", "Prague_AV",
  "Vienna_AW", "Zurich_AX", "Rome_AY", "Madrid_AZ", "Athens_BA", "Sofia_BB",
  "Riga_BC", "Tallinn_BD", "Helsinki_BE", "Stockholm_BF", "Dublin_BG", "Reykjavik_BH",
];

const COUNTRIES = [
  "Japan", "Chile", "Germany", "Nigeria", "USA", "India",
  "Brazil", "Mexico", "UK", "Australia", "South Korea", "Canada",
  "Kenya", "Portugal", "Indonesia", "Thailand", "UAE", "France",
  "Egypt", "Sweden", "Philippines", "Vietnam", "Bangladesh", "Pakistan",
  "Ghana", "DR Congo", "Ethiopia", "Tunisia", "Morocco", "Senegal",
  "Colombia", "Ecuador", "Peru", "Cuba", "Afghanistan", "Azerbaijan",
  "Georgia", "Armenia", "Belarus", "Ukraine", "Poland", "Czech Republic",
  "Austria", "Switzerland", "Italy", "Spain", "Greece", "Bulgaria",
  "Latvia", "Estonia", "Finland", "Norway", "Ireland", "Iceland",
  "Argentina", "Turkey", "Singapore", "Malaysia", "New Zealand", "South Africa",
];

const MODALITIES: DataModality[] = ["photo", "video", "audio", "text", "label"];

interface Contributor {
  rank: number;
  name: string;
  country: string;
  earnings: number;
  approvedItems: number;
  trustScore: number;
  topModality: DataModality;
  streak: number;
  trend: "up" | "down" | "same";
  trendDelta: number;
  joinedWeeksAgo: number;
}

function generateContributors(): Contributor[] {
  return NAMES.map((name, i) => {
    const base = Math.pow(0.92, i) * 12000;
    const earnings = Math.round(base + Math.random() * base * 0.3);
    const approvedItems = Math.round(earnings / (0.15 + Math.random() * 0.8));
    const trustScore = Math.min(100, Math.round(92 + Math.random() * 8));
    const streak = Math.max(0, Math.round(Math.random() * 45 - i * 0.15));
    const trendVal = Math.random();
    return {
      rank: i + 1,
      name,
      country: COUNTRIES[i % COUNTRIES.length],
      earnings,
      approvedItems,
      trustScore,
      topModality: MODALITIES[Math.floor(Math.random() * MODALITIES.length)],
      streak,
      trend: trendVal > 0.6 ? "up" : trendVal > 0.3 ? "same" : "down",
      trendDelta: Math.round(Math.random() * 12),
      joinedWeeksAgo: Math.round(4 + Math.random() * 80),
    };
  });
}

const ALL_CONTRIBUTORS = generateContributors();
const PER_PAGE = 25;

const MODALITY_ICONS: Record<DataModality, typeof ImageIcon> = {
  photo: ImageIcon,
  video: Video,
  audio: Mic,
  text: MessageSquare,
  label: Target,
};

const TIME_FILTERS = ["All Time", "This Month", "This Week"] as const;

export default function LeaderboardPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [timeFilter, setTimeFilter] = useState<string>("All Time");
  const [modalityFilter, setModalityFilter] = useState<string>("All");

  const filtered = useMemo(() => {
    let result = [...ALL_CONTRIBUTORS];
    if (modalityFilter !== "All") {
      result = result.filter(c => c.topModality === modalityFilter);
    }
    if (timeFilter === "This Month") {
      result = result.map(c => ({ ...c, earnings: Math.round(c.earnings * 0.12), approvedItems: Math.round(c.approvedItems * 0.12) }));
    } else if (timeFilter === "This Week") {
      result = result.map(c => ({ ...c, earnings: Math.round(c.earnings * 0.03), approvedItems: Math.round(c.approvedItems * 0.03) }));
    }
    result.sort((a, b) => b.earnings - a.earnings);
    return result.map((c, i) => ({ ...c, rank: i + 1 }));
  }, [timeFilter, modalityFilter]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const top3 = filtered.slice(0, 3);

  return (
    <div className={`container animate-fade-in`}>
      <div className={styles.header}>
        <div>
          <h1 className="h1">Leaderboard</h1>
          <p className="text-secondary">Top contributors ranked by total earnings.</p>
        </div>
      </div>

      {/* ── PODIUM ── */}
      <div className={styles.podium}>
        {[1, 0, 2].map((idx) => {
          const c = top3[idx];
          if (!c) return null;
          const meta = MODALITY_META[c.topModality];
          const MIcon = MODALITY_ICONS[c.topModality];
          const isFirst = idx === 0;
          return (
            <motion.div
              key={c.name}
              className={`${styles.podiumCard} ${isFirst ? styles.podiumFirst : ""}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <div className={styles.podiumRank}>
                {c.rank === 1 ? <Crown size={20} className={styles.goldIcon} /> : c.rank === 2 ? <Medal size={18} className={styles.silverIcon} /> : <Medal size={18} className={styles.bronzeIcon} />}
                <span className={styles.podiumRankNum}>#{c.rank}</span>
              </div>
              <div className={styles.podiumAvatar}>
                {c.name.charAt(0).toUpperCase()}
              </div>
              <div className={styles.podiumName}>{c.name}</div>
              <div className={styles.podiumCountry}>{c.country}</div>
              <div className={styles.podiumEarnings}>${c.earnings.toLocaleString()}</div>
              <div className={styles.podiumStats}>
                <div className={styles.podiumStat}>
                  <span className={styles.podiumStatVal}>{c.approvedItems.toLocaleString()}</span>
                  <span className={styles.podiumStatLbl}>Approved</span>
                </div>
                <div className={styles.podiumStatDivider} />
                <div className={styles.podiumStat}>
                  <span className={styles.podiumStatVal}>{c.trustScore}</span>
                  <span className={styles.podiumStatLbl}>Trust</span>
                </div>
                <div className={styles.podiumStatDivider} />
                <div className={styles.podiumStat}>
                  <span className={styles.podiumStatVal} style={{ color: meta.color }}><MIcon size={12} /></span>
                  <span className={styles.podiumStatLbl}>{meta.label}</span>
                </div>
              </div>
              {c.streak > 0 && (
                <div className={styles.podiumStreak}>
                  <Flame size={12} /> {c.streak}-day streak
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* ── FILTERS ── */}
      <div className={styles.toolbar}>
        <div className={styles.timeFilters}>
          {TIME_FILTERS.map(t => (
            <button
              key={t}
              className={`${styles.timeBtn} ${timeFilter === t ? styles.timeBtnActive : ""}`}
              onClick={() => { setTimeFilter(t); setCurrentPage(1); }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className={styles.modalityFilters}>
          <button
            className={`${styles.modBtn} ${modalityFilter === "All" ? styles.modBtnActive : ""}`}
            onClick={() => { setModalityFilter("All"); setCurrentPage(1); }}
          >
            All
          </button>
          {MODALITIES.map(m => {
            const meta = MODALITY_META[m];
            const MIcon = MODALITY_ICONS[m];
            const isActive = modalityFilter === m;
            return (
              <button
                key={m}
                className={`${styles.modBtn} ${isActive ? styles.modBtnActive : ""}`}
                onClick={() => { setModalityFilter(m); setCurrentPage(1); }}
                style={isActive ? { color: meta.color, borderColor: `${meta.color}44` } : undefined}
              >
                <MIcon size={13} />
              </button>
            );
          })}
        </div>
      </div>

      {/* ── TABLE ── */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thRank}>#</th>
              <th className={styles.thName}>Contributor</th>
              <th className={styles.thHideMobile}>Top Skill</th>
              <th className={styles.thHideMobile}>Trust</th>
              <th className={styles.thHideMobile}>Approved</th>
              <th className={styles.thHideMobile}>Streak</th>
              <th className={styles.thEarnings}>Earnings</th>
              <th className={styles.thTrend}>Trend</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((c, i) => {
              const meta = MODALITY_META[c.topModality];
              const MIcon = MODALITY_ICONS[c.topModality];
              const isTop3 = c.rank <= 3;
              return (
                <motion.tr
                  key={c.name}
                  className={`${styles.row} ${isTop3 ? styles.rowTop : ""}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <td className={styles.cellRank}>
                    {c.rank <= 3 ? (
                      <span className={`${styles.medalBadge} ${c.rank === 1 ? styles.gold : c.rank === 2 ? styles.silver : styles.bronze}`}>
                        {c.rank}
                      </span>
                    ) : (
                      <span className={styles.rankNum}>{c.rank}</span>
                    )}
                  </td>
                  <td className={styles.cellName}>
                    <div className={styles.nameRow}>
                      <div className={styles.avatar}>{c.name.charAt(0)}</div>
                      <div className={styles.nameCol}>
                        <span className={styles.userName}>{c.name}</span>
                        <span className={styles.userCountry}>{c.country}</span>
                      </div>
                    </div>
                  </td>
                  <td className={`${styles.cellSkill} ${styles.hideMobile}`}>
                    <span className={styles.skillBadge} style={{ color: meta.color, background: meta.bg }}>
                      <MIcon size={12} />
                      {meta.label}
                    </span>
                  </td>
                  <td className={`${styles.cellTrust} ${styles.hideMobile}`}>
                    <div className={styles.trustBar}>
                      <div className={styles.trustFill} style={{ width: `${c.trustScore}%` }} />
                    </div>
                    <span className={styles.trustNum}>{c.trustScore}</span>
                  </td>
                  <td className={`${styles.cellApproved} ${styles.hideMobile}`}>
                    {c.approvedItems.toLocaleString()}
                  </td>
                  <td className={`${styles.cellStreak} ${styles.hideMobile}`}>
                    {c.streak > 0 ? (
                      <span className={styles.streakBadge}>
                        <Flame size={11} />
                        {c.streak}d
                      </span>
                    ) : (
                      <span className={styles.noStreak}>—</span>
                    )}
                  </td>
                  <td className={styles.cellEarnings}>
                    <span className={styles.earningsVal}>${c.earnings.toLocaleString()}</span>
                  </td>
                  <td className={styles.cellTrend}>
                    {c.trend === "up" ? (
                      <span className={styles.trendUp}><ArrowUpRight size={14} /> {c.trendDelta}</span>
                    ) : c.trend === "down" ? (
                      <span className={styles.trendDown}><ArrowDownRight size={14} /> {c.trendDelta}</span>
                    ) : (
                      <span className={styles.trendSame}><Minus size={14} /></span>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── PAGINATION ── */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} />
          </button>
          <div className={styles.pageNumbers}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                className={`${styles.pageNum} ${currentPage === p ? styles.pageNumActive : ""}`}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            className={styles.pageBtn}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={16} />
          </button>
          <span className={styles.pageInfo}>
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filtered.length)} of {filtered.length}
          </span>
        </div>
      )}
    </div>
  );
}
