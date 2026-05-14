"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");
  const isWorker = pathname?.startsWith("/worker");
  const isAuth = pathname === "/login" || pathname === "/signup" || pathname === "/forgot-password" || pathname === "/reset-password";
  const hideNavbar = isDashboard || isWorker || isAuth;

  return (
    <>
      {!hideNavbar && <Navbar />}
      <main style={hideNavbar ? (isAuth ? {} : { height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }) : { paddingTop: '80px', minHeight: '100vh' }}>
        {children}
      </main>
    </>
  );
}
