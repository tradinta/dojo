"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  ArrowLeft, Terminal, ShieldAlert, Globe, Lock, Save, Trash2, Power
} from "lucide-react";
import styles from "./page.module.css";

export default function CampaignManagerConsole() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : "COL-901";

  return (
    <div className={`animate-fade-in ${styles.managerPage}`}>
      
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href={`/dashboard/campaigns/${id}`} className={styles.backLink}>
            <ArrowLeft size={16} /> Analytics Dashboard
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Manager Console</h1>
            <span className={styles.badgeId}>{id}</span>
          </div>
          <p className="text-secondary mt-2">Configure core architecture, rate limits, and integrations.</p>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.saveBtn}><Save size={16}/> Save Configuration</button>
        </div>
      </div>

      <div className={styles.layoutGrid}>
        
        {/* Navigation Sidebar */}
        <div className={styles.sideNav}>
          <button className={`${styles.navItem} ${styles.navActive}`}><Terminal size={16}/> API & Webhooks</button>
          <button className={styles.navItem}><ShieldAlert size={16}/> Rate Limiting</button>
          <button className={styles.navItem}><Globe size={16}/> Geofencing</button>
          <button className={styles.navItem}><Lock size={16}/> Access & Privacy</button>
          <div className={styles.navDivider} />
          <button className={styles.navItemDanger}><Power size={16}/> Danger Zone</button>
        </div>

        {/* Settings Forms */}
        <div className={styles.settingsArea}>
          
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <h2 className="h2">API & Webhooks</h2>
              <div className={styles.toggleSwitch}>
                <div className={`${styles.toggleKnob} ${styles.toggleOn}`} />
              </div>
            </div>
            <p className="text-secondary text-sm mb-6">Stream completed data instantly to your servers via POST requests.</p>
            
            <div className={styles.formGroup}>
              <label>Endpoint URL</label>
              <input type="text" className={styles.input} defaultValue="https://api.yourcompany.com/v1/opendojo-ingest" />
            </div>

            <div className={styles.formGroup}>
              <label>Secret Key (For signature verification)</label>
              <div className={styles.inputWrapper}>
                <Lock size={14} className={styles.inputIcon} />
                <input type="password" className={styles.inputWithIcon} defaultValue="sk_live_1234567890" />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Trigger Events</label>
              <div className={styles.checkboxGrid}>
                <label className={styles.checkLabel}><input type="checkbox" defaultChecked /> On item approved</label>
                <label className={styles.checkLabel}><input type="checkbox" /> On item rejected</label>
                <label className={styles.checkLabel}><input type="checkbox" defaultChecked /> On campaign complete</label>
                <label className={styles.checkLabel}><input type="checkbox" /> On budget low</label>
              </div>
            </div>
          </div>

          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <h2 className="h2">Rate Limiting</h2>
            </div>
            <p className="text-secondary text-sm mb-6">Prevent individual workers from submitting too much data and skewing the dataset.</p>
            
            <div className={styles.splitRow}>
              <div className={styles.formGroup}>
                <label>Max items per worker (Total)</label>
                <input type="number" className={styles.input} defaultValue={50} />
              </div>
              <div className={styles.formGroup}>
                <label>Max items per worker (Daily)</label>
                <input type="number" className={styles.input} defaultValue={10} />
              </div>
            </div>
          </div>

          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <h2 className="h2">Geofencing Restrictions</h2>
              <div className={styles.toggleSwitch}>
                <div className={`${styles.toggleKnob} ${styles.toggleOff}`} />
              </div>
            </div>
            <p className="text-secondary text-sm mb-6">Only allow workers from specific regions to access this campaign.</p>
            
            <div className={styles.formGroup}>
              <label>Allowed Regions</label>
              <select className={styles.select} disabled>
                <option>North America (US, CA)</option>
                <option>Europe (EU, UK)</option>
                <option>Global (Any)</option>
              </select>
              <p className="text-tertiary text-sm mt-2">Enable geofencing to configure regions.</p>
            </div>
          </div>

          {/* DANGER ZONE */}
          <div className={styles.dangerZoneCard}>
            <h2 className="h2 text-danger mb-4">Danger Zone</h2>
            
            <div className={styles.dangerRow}>
              <div>
                <h4 className="font-semibold mb-1">Pause Campaign</h4>
                <p className="text-sm text-secondary">Temporarily stop accepting new submissions. Existing escrow is maintained.</p>
              </div>
              <button className={styles.warnBtn}>Pause Campaign</button>
            </div>

            <div className={styles.dangerDivider} />

            <div className={styles.dangerRow}>
              <div>
                <h4 className="font-semibold mb-1">Archive & Delete</h4>
                <p className="text-sm text-secondary">Permanently close the campaign. Unused escrow is refunded to wallet. Irreversible.</p>
              </div>
              <button className={styles.dangerBtn}><Trash2 size={14}/> Delete Campaign</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
