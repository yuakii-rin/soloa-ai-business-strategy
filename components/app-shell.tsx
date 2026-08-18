"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import { Sidebar } from "@/components/sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  if (pathname === "/report") return <>{children}</>;
  const isHome = pathname === "/";
  return (
    <div className={`app-shell ${isHome ? "app-shell--home" : "app-shell--editorial"}`}>
      <Sidebar />
      <MobileNavigation />
      <div className="workspace">
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
