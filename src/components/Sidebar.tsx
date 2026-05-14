"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, PlusCircle, Target, CreditCard, Settings, 
  ChevronLeft, ChevronRight, Activity, Search, Box, Database, 
  Users, Terminal, Globe, ChevronDown, X
} from "lucide-react";
import styles from "./Sidebar.module.css";

const MENU_GROUPS = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
      { name: "Active Campaigns", path: "/dashboard/campaigns", icon: Activity, badge: "3" },
      { name: "Worker Pool", path: "/dashboard/workers", icon: Users },
    ]
  },
  {
    title: "JOBS & ROUTING",
    items: [
      { name: "Data Collection", path: "/dashboard/collection", icon: Database },
      { name: "Data Labeling", path: "/dashboard/labeling", icon: Target },
      { name: "Quality Assurance", path: "/dashboard/qa", icon: Box, badge: "12" },
    ]
  },
  {
    title: "INFRASTRUCTURE",
    items: [
      { name: "Wallet & Deposits", path: "/dashboard/wallet", icon: CreditCard },
      { name: "API & Webhooks", path: "/dashboard/api", icon: Terminal },
      { name: "Global Settings", path: "/dashboard/settings", icon: Globe },
    ]
  }
];

export function Sidebar({ mobileMenuOpen, setMobileMenuOpen }: { mobileMenuOpen?: boolean, setMobileMenuOpen?: (v: boolean) => void }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""} ${mobileMenuOpen ? styles.mobileOpen : ""}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.projectSwitcher}>
          <div className={styles.projectIcon}>OD</div>
          {!isCollapsed && (
            <div className={styles.projectDetails}>
              <span className={styles.projectName}>OpenDojo Org</span>
              <span className={styles.projectPlan}>Enterprise Plan</span>
            </div>
          )}
          {!isCollapsed && <ChevronDown size={14} className={styles.projectCaret} />}
        </div>
        
        {/* Mobile Close Button */}
        <button className={styles.mobileCloseBtn} onClick={() => setMobileMenuOpen?.(false)}>
          <X size={20} />
        </button>
      </div>

      <div className={styles.searchContainer}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          {!isCollapsed && <span className={styles.searchText}>Search...</span>}
          {!isCollapsed && <span className={styles.searchShortcut}>⌘K</span>}
        </div>
      </div>

      <div className={styles.scrollArea}>
        {MENU_GROUPS.map((group, idx) => (
          <div key={idx} className={styles.menuGroup}>
            {!isCollapsed && <div className={styles.groupTitle}>{group.title}</div>}
            {isCollapsed && <div className={styles.groupDivider} />}
            
            <nav className={styles.nav}>
              {group.items.map(item => {
                const isActive = pathname === item.path;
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
                      <span className={styles.navBadge}>{item.badge}</span>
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
