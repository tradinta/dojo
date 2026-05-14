"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { 
  Bell, LifeBuoy, Zap, ChevronRight, Menu, 
  Search, Command, Wifi, UserPlus, ChevronDown
} from "lucide-react";
import styles from "./layout.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  // Generate simple breadcrumb from pathname
  const pathSegment = pathname?.split("/").pop() || "workspace";
  const formattedSegment = pathSegment.charAt(0).toUpperCase() + pathSegment.slice(1);

  return (
    <div className={styles.layout}>
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className={styles.mobileOverlay} 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className={styles.mainArea}>
        
        {/* PREMIUM TOPBAR */}
        <header className={styles.topbar}>
          
          <div className={styles.topbarLeft}>
            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(true)}>
              <Menu size={20} />
            </button>
            
            <div className={styles.breadcrumbs}>
              <Link href="/dashboard" className={styles.crumb}>Workspace</Link>
              <ChevronRight size={14} className={styles.crumbIcon} />
              <div className={styles.crumbActive}>
                {formattedSegment === "Dashboard" ? "Overview" : formattedSegment}
              </div>
            </div>

            <div className={styles.syncStatus}>
              <div className={styles.syncDot} />
              <span>Live Sync</span>
            </div>
          </div>

          <div className={styles.topbarCenter}>
            <div className={styles.commandPalette}>
              <Search size={14} className={styles.cmdIcon} />
              <span className={styles.cmdPlaceholder}>Search across your organization...</span>
              <div className={styles.cmdShortcut}>
                <Command size={12} /> K
              </div>
            </div>
          </div>
          
          <div className={styles.topbarRight}>
            
            <button className={styles.inviteBtn}>
              <UserPlus size={14} /> Invite
            </button>

            <Link href="/dashboard/wallet" className={styles.creditsBadge}>
              <Zap size={14} className="text-warning" style={{color:'#F5A623'}} />
              <span>$5,480.00</span>
            </Link>
            
            <div className={styles.actionDivider} />
            
            <button className={styles.iconBtn} title="Help & Support">
              <LifeBuoy size={16} />
            </button>
            
            <button className={styles.iconBtn} title="Notifications">
              <div className={styles.notificationDot} />
              <Bell size={16} />
            </button>
            
            <div className={styles.actionDivider} />
            <ThemeToggle />
            
            <button className={styles.profileDropdown}>
              <div className={styles.avatarBtn}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className={styles.avatarImg} />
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
