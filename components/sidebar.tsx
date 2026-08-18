"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/constants/navigation";

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <Link className="wordmark" href="/" aria-label="Soloa home">
        Soloa
      </Link>
      <nav className="sidebar-nav" aria-label="Main modules">
        {navigationItems.map((item, index) => {
          const isActive = isActiveRoute(pathname, item.href);

          return (
            <Link
              className="nav-link"
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              key={item.href}
            >
              <span className="nav-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-footer" aria-hidden="true">
        <span>Independent practice</span>
        <span>Visual Sprint 01</span>
      </div>
    </aside>
  );
}
