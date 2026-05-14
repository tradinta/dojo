"use client";

import { useState, useEffect } from "react";
import { WorkerSidebar } from "@/components/WorkerSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { 
  Bell, HelpCircle, ChevronRight, Menu, 
  Search, Command, Flame, ChevronDown
} from "lucide-react";
import styles from "@/app/dashboard/layout.module.css"; // Reuse existing topbar layout styles
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function WorkerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const pathSegment = pathname?.split("/").pop() || "Hub";
  const formattedSegment = pathSegment.charAt(0).toUpperCase() + pathSegment.slice(1);

  return (
    <div className={styles.layout}>
      <WorkerSidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      {mobileMenuOpen && (
        <div 
          className={styles.mobileOverlay} 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className={styles.mainArea}>
        
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(true)}>
              <Menu size={20} />
            </button>
            
            <div className={styles.breadcrumbs}>
              <Link href="/worker" className={styles.crumb}>Worker Portal</Link>
              <ChevronRight size={14} className={styles.crumbIcon} />
              <div className={styles.crumbActive}>
                {formattedSegment === "Worker" ? "My Hub" : formattedSegment}
              </div>
            </div>
          </div>

          <div className={styles.topbarCenter}>
            <div className={styles.commandPalette}>
              <Search size={14} className={styles.cmdIcon} />
              <span className={styles.cmdPlaceholder}>Search for specific tasks (e.g., "Bounding box")...</span>
              <div className={styles.cmdShortcut}>
                <Command size={12} /> K
              </div>
            </div>
          </div>
          
          <div className={styles.topbarRight}>
            
            <div className={styles.creditsBadge} style={{background: 'rgba(229, 72, 77, 0.1)', borderColor: 'rgba(229, 72, 77, 0.2)', color: 'var(--danger-color)'}}>
              <Flame size={14} />
              <span>12 Day Streak!</span>
            </div>
            
            <div className={styles.actionDivider} />
            
            <button className={styles.iconBtn} title="Help & Support">
              <HelpCircle size={16} />
            </button>
            
            <button className={styles.iconBtn} title="Notifications">
              <div className={styles.notificationDot} />
              <Bell size={16} />
            </button>
            
            <div className={styles.actionDivider} />
            <ThemeToggle />
            
            <button className={styles.profileDropdown}>
              <div className={styles.avatarBtn}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jack" alt="User" className={styles.avatarImg} />
              </div>
              <ChevronDown size={14} className={styles.profileCaret} />
            </button>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.contentInner}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
