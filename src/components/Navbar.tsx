"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Radio, Zap, Briefcase, Trophy, ChevronDown, Sparkles 
} from "lucide-react";
import styles from "./Navbar.module.css";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { name: "Feed", path: "/feed", icon: Radio },
  { name: "Earn", path: "/worker", icon: Zap },
  { name: "Workspace", path: "/dashboard", icon: Briefcase },
  { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.backdropBlur} />
      
      <div className={styles.container}>
        
        {/* LOGO */}
        <div className={styles.leftSection}>
          <Link href="/" className={styles.logoGroup}>
            <div className={styles.logoMark}>
              <div className={styles.logoInner} />
            </div>
            <span className={styles.logoText}>opendojo</span>
          </Link>
          
          {/* DESKTOP NAV */}
          <nav className={styles.nav}>
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              const Icon = item.icon;
              return (
                <Link 
                  key={item.path} 
                  href={item.path} 
                  className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                >
                  <Icon className={styles.navIcon} size={16} />
                  <span className={styles.navText}>{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className={styles.activeUnderline}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* RIGHT ACTIONS */}
        <div className={styles.rightSection}>
          <div className={styles.resourceMenu}>
            <span>Resources</span>
            <ChevronDown size={14} className="text-tertiary" />
          </div>
          
          <div className={styles.divider} />
          
          <ThemeToggle />
          
          <div className={styles.divider} />

          <Link href="/login" className={styles.loginLink}>
            Log in
          </Link>
        </div>

      </div>
    </header>
  );
}
