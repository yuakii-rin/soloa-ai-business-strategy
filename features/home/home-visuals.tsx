"use client";

import { useEffect, type ElementType, type ReactNode } from "react";
import { PageContainer } from "@/components/ui";
import styles from "./home.module.css";

export function HomeStyles() {
  useEffect(() => {
    document.body.classList.remove("editorial-app-active");
    document.getElementById("editorial-app-theme")?.remove();
    const styleId = "home-baseline-theme";
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      .app-shell--home,
      .app-shell--home .workspace,
      .app-shell--home .main-content { background: #0b0c0a; }
      .app-shell--home .sidebar { border-right-color: #4a4d46; background: #0b0c0a; color: #f4f0e4; }
      .app-shell--home .sidebar .wordmark { color: #f4f0e4; }
      .app-shell--home .sidebar-nav { border-top-color: #4a4d46; }
      .app-shell--home .nav-link { border-bottom-color: #30322e; color: #a5a79f; }
      .app-shell--home .nav-link:hover { background: #151612; color: #f4f0e4; }
      .app-shell--home .nav-link[aria-current="page"] { border-color: #f4f0e4; background: #c9dce0; color: #151612; }
      .app-shell--home .nav-link[aria-current="page"] .nav-index { color: #151612; }
      .app-shell--home .sidebar-footer { border-top-color: #30322e; color: #777a72; }
      .app-shell--home .mobile-header { border-bottom-color: #4a4d46; background: #0b0c0a; }
      .app-shell--home .mobile-header .wordmark { color: #f4f0e4; }
      .app-shell--home .mobile-module-menu > summary { border-color: #f4f0e4; background: #151612; color: #f4f0e4; }
    `;
    document.head.appendChild(style);

    return () => document.getElementById(styleId)?.remove();
  }, []);

  return null;
}

export function HomeLayout({ children }: { children: ReactNode }) {
  return <PageContainer><HomeStyles /><div className={styles.homeBaseline}>{children}</div></PageContainer>;
}

export function HomeHero({ as: Tag = "div", className, children }: { as?: ElementType; className: string; children: ReactNode }) {
  return <Tag className={className}>{children}</Tag>;
}

export function HomeCard({ className, children }: { className: string; children: ReactNode }) {
  return <div className={className}>{children}</div>;
}
