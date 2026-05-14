"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Briefcase, Target, Award, Wallet, 
  ChevronLeft, ChevronRight, Zap, TrendingUp, Search, X
} from "lucide-react";
import styles from "@/components/Sidebar.module.css"; // Reuse existing sidebar styles

const MENU_GROUPS = [
  {
    title: "EARNINGS & HUB",
    items: [
      { name: "My Hub", path: "/worker", icon: Zap },
      { name: "Quest Board", path: "/worker/quests", icon: Briefcase, badge: "12 New" },
      { name: "My Submissions", path: "/worker/submissions", icon: Target },
    ]
  },
  {
    title: "PERFORMANCE",
    items: [
      { name: "Trust & Stats", path: "/worker/stats", icon: TrendingUp },
      { name: "Leaderboard", path: "/worker/leaderboard", icon: Award },
    ]
  },
  {
    title: "FINANCE",
    items: [
      { name: "Wallet & Payouts", path: "/worker/wallet", icon: Wallet },
    ]
  }
];

export function WorkerSidebar({ mobileMenuOpen, setMobileMenuOpen }: { mobileMenuOpen?: boolean, setMobileMenuOpen?: (v: boolean) => void }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""} ${mobileMenuOpen ? styles.mobileOpen : ""}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.projectSwitcher}>
          <div className={styles.projectIcon} style={{background: 'linear-gradient(135deg, #b162ff 0%, #3291ff 100%)'}}>W</div>
          {!isCollapsed && (
            <div className={styles.projectDetails}>
              <span className={styles.projectName}>Worker Portal</span>
              <span className={styles.projectPlan}>Global Contributor</span>
            </div>
          )}
        </div>
        
        {/* Mobile Close Button */}
        <button className={styles.mobileCloseBtn} onClick={() => setMobileMenuOpen?.(false)}>
          <X size={20} />
        </button>
      </div>

      <div className={styles.searchContainer}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          {!isCollapsed && <span className={styles.searchText}>Search quests...</span>}
        </div>
      </div>

      <div className={styles.scrollArea}>
        {MENU_GROUPS.map((group, idx) => (
          <div key={idx} className={styles.menuGroup}>
            {!isCollapsed && <div className={styles.groupTitle}>{group.title}</div>}
            {isCollapsed && <div className={styles.groupDivider} />}
            
            <nav className={styles.nav}>
              {group.items.map(item => {
                const isRoot = item.path === '/worker';
                const isActive = pathname === item.path || (!isRoot && pathname?.startsWith(`${item.path}/`));
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.path} 
                    href={item.path} 
                    className={`${styles.navItem} ${isActive ? styles.active : ""}`}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <Icon size={16} className={styles.navIcon} />
                    {!isCollapsed && <span className={styles.navLabel}>{item.name}</span>}
                    {!isCollapsed && item.badge && (
                      <span className={styles.navBadge} style={{background: 'rgba(177, 98, 255, 0.2)', borderColor: 'rgba(177, 98, 255, 0.3)', color: '#b162ff'}}>{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className={styles.sidebarFooter}>
        <button 
          className={styles.collapseBtn} 
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
