import Link from "next/link";
import { ArrowRight, ArrowUpRight, Image as ImageIcon, MessageSquare, Video, Mic, Target, Users, Globe, MapPin, Train, UtensilsCrossed, Speech, Mountain, Pen, Store } from "lucide-react";
import styles from "./page.module.css";

const USE_CASES = [
  { icon: Train, title: "Trains in your country", desc: "A hobbyist in Tokyo wants 30 photos of freight trains from East Africa. Funded $10, fulfilled in a day.", budget: "$10", items: "30 photos" },
  { icon: UtensilsCrossed, title: "Street food close-ups", desc: "A food blogger needs authentic street food photography from Southeast Asia for a cookbook.", budget: "$25", items: "50 photos" },
  { icon: Speech, title: "Say this in your accent", desc: "A linguist collecting regional pronunciations of the word 'water' in 40 different English accents.", budget: "$60", items: "40 recordings" },
  { icon: Mountain, title: "Autumn in Sweden", desc: "Someone in Brazil wants to see what October looks like in Scandinavia. Real photos, not stock.", budget: "$15", items: "45 photos" },
  { icon: Pen, title: "Write me your imagination", desc: "A creative AI researcher collecting 500-word fictional stories from people in different cultures.", budget: "$50", items: "25 stories" },
  { icon: Store, title: "Corner shops worldwide", desc: "An architect documenting small retail storefronts across different countries for a thesis.", budget: "$20", items: "60 photos" },
];

const DATA_TYPES = [
  { icon: ImageIcon, label: "Photos", desc: "Anything you can see — objects, places, textures, moments" },
  { icon: Video, label: "Video", desc: "Short clips, walkthroughs, time-lapses, screen recordings" },
  { icon: Mic, label: "Audio", desc: "Spoken phrases, ambient sound, music, accents" },
  { icon: MessageSquare, label: "Text", desc: "Stories, descriptions, translations, opinions" },
  { icon: Target, label: "Labels", desc: "Annotate existing data with categories, boxes, or tags" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Describe what you want", desc: "Write a plain-language brief. 'I want 30 photos of trains in your country, taken from platforms.' Set your price per item." },
  { step: "02", title: "Fund the campaign", desc: "Deposit as little as $5. Your money sits in escrow until you approve submissions. No risk." },
  { step: "03", title: "People around the world respond", desc: "Contributors in matching locations and skill sets see your quest. They submit real, original content." },
  { step: "04", title: "Review, approve, download", desc: "Inspect each submission. Approve the good ones (funds release to the contributor), reject the rest. Export everything." },
];

const NUMBERS = [
  { value: "1.2M", label: "Contributors in 150+ countries" },
  { value: "50M+", label: "Photos, clips, recordings, and texts collected" },
  { value: "$0.01", label: "Minimum price per item — you set the rate" },
  { value: "<24h", label: "Typical turnaround for small batches" },
];

export default function LandingPage() {
  return (
    <div className={styles.page}>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <p className={styles.eyebrow}>A marketplace for real-world data</p>
            <h1 className={styles.headline}>
              Ask the world for photos, audio, video, or text — and pay per item.
            </h1>
            <p className={styles.subline}>
              Opendojo lets anyone request original content from real people 
              around the globe. Training an AI model? Curious about life in another 
              country? Building a dataset? Describe what you need, set your 
              price per item, and people deliver.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/dashboard" className={styles.btnPrimary}>
                Create a Request <ArrowRight size={16} />
              </Link>
              <Link href="/worker" className={styles.btnSecondary}>
                Earn by Contributing <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.infoCard}>
              <div className={styles.infoCardHeader}>
                <span className={styles.liveDot} />
                <span>Happening now</span>
              </div>
              <div className={styles.infoMetrics}>
                <div className={styles.infoMetric}>
                  <span className={styles.infoValue}>2,847</span>
                  <span className={styles.infoLabel}>People online</span>
                </div>
                <div className={styles.infoMetric}>
                  <span className={styles.infoValue}>341</span>
                  <span className={styles.infoLabel}>Open requests</span>
                </div>
              </div>
              <div className={styles.infoFeed}>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot} style={{ background: 'var(--success-color)' }} />
                  <span>30 train photos delivered — <strong>Kenya → Tokyo</strong></span>
                  <span className={styles.feedTime}>2m ago</span>
                </div>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot} style={{ background: '#3291ff' }} />
                  <span>New request — <strong>&quot;Autumn leaves in Stockholm&quot;</strong></span>
                  <span className={styles.feedTime}>8m ago</span>
                </div>
                <div className={styles.feedItem}>
                  <div className={styles.feedDot} style={{ background: '#b162ff' }} />
                  <span>40 voice clips approved — <strong>English Accents</strong></span>
                  <span className={styles.feedTime}>14m ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NUMBERS ── */}
      <section className={styles.numbersSection}>
        <div className={styles.numbersGrid}>
          {NUMBERS.map((n) => (
            <div key={n.value} className={styles.numberItem}>
              <span className={styles.numberValue}>{n.value}</span>
              <span className={styles.numberLabel}>{n.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLeft}>
            <p className={styles.eyebrow}>What people are requesting</p>
            <h2 className={styles.sectionTitle}>From serious research to pure curiosity.</h2>
            <p className={styles.sectionDesc}>
              Some people use Opendojo to build datasets for computer vision. 
              Others just want to see what a train station looks like in Peru. 
              Both are welcome.
            </p>
          </div>
          <div className={styles.useCaseGrid}>
            {USE_CASES.map((uc) => {
              const Icon = uc.icon;
              return (
              <div key={uc.title} className={styles.useCaseCard}>
                <div className={styles.useCaseIcon}><Icon size={18} /></div>
                <div className={styles.useCaseBody}>
                  <h3 className={styles.useCaseTitle}>{uc.title}</h3>
                  <p className={styles.useCaseDesc}>{uc.desc}</p>
                  <div className={styles.useCaseMeta}>
                    <span>{uc.budget}</span>
                    <span className={styles.metaDot} />
                    <span>{uc.items}</span>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DATA TYPES ── */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionCenter}>
            <p className={styles.eyebrow}>What you can request</p>
            <h2 className={styles.sectionTitle}>Five formats. Infinite possibilities.</h2>
          </div>
          <div className={styles.dataGrid}>
            {DATA_TYPES.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.label} className={styles.dataCard}>
                  <Icon size={20} className={styles.dataIcon} />
                  <div>
                    <h3 className={styles.dataTitle}>{d.label}</h3>
                    <p className={styles.dataDesc}>{d.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionCenter}>
            <p className={styles.eyebrow}>How it works</p>
            <h2 className={styles.sectionTitle}>Describe it. Fund it. Get it.</h2>
          </div>
          <div className={styles.stepsGrid}>
            {HOW_IT_WORKS.map((s) => (
              <div key={s.step} className={styles.stepCard}>
                <span className={styles.stepNumber}>{s.step}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TWO-SIDED CTA ── */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.dualGrid}>
            <div className={styles.dualCard}>
              <div className={styles.dualIconRow}>
                <Users size={20} />
                <span className={styles.dualLabel}>Requesting</span>
              </div>
              <h3 className={styles.dualTitle}>You need something from the real world</h3>
              <p className={styles.dualDesc}>
                Photos of specific places, recordings of specific phrases, labeled 
                images for a model, or just honest answers to honest questions. 
                Set your price, fund escrow, and watch it come in.
              </p>
              <Link href="/dashboard" className={styles.dualLink}>
                Create a Request <ArrowRight size={14} />
              </Link>
            </div>
            <div className={styles.dualCard}>
              <div className={styles.dualIconRow}>
                <MapPin size={20} />
                <span className={styles.dualLabel}>Contributing</span>
              </div>
              <h3 className={styles.dualTitle}>You have a phone and five minutes</h3>
              <p className={styles.dualDesc}>
                Browse open requests. Snap a photo of the train outside your 
                window. Record your grandmother saying &quot;good morning.&quot; Write a 
                paragraph about your hometown. Get paid per approved item.
              </p>
              <Link href="/worker" className={styles.dualLink}>
                Start Earning <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLeft}>
            <span className={styles.footerLogo}>opendojo</span>
            <p className={styles.footerCopy}>Real content from real people, on demand.</p>
          </div>
          <div className={styles.footerLinks}>
            <div className={styles.footerCol}>
              <span className={styles.footerColTitle}>Product</span>
              <Link href="/feed">Browse Requests</Link>
              <Link href="/dashboard">Workspace</Link>
              <Link href="/worker">Earn</Link>
            </div>
            <div className={styles.footerCol}>
              <span className={styles.footerColTitle}>Resources</span>
              <a href="#">Documentation</a>
              <a href="#">API Reference</a>
              <a href="#">Status</a>
            </div>
            <div className={styles.footerCol}>
              <span className={styles.footerColTitle}>Company</span>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Careers</a>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Opendojo. All rights reserved.</span>
        </div>
      </footer>

    </div>
  );
}
