"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/constants/navigation";

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export function MobileNavigation() {
  const pathname = usePathname();
  const activeIndex = Math.max(0, navigationItems.findIndex((item) => isActiveRoute(pathname, item.href)));
  const activeItem = navigationItems[activeIndex];

  return (
    <header className="mobile-header">
      <div className="mobile-brand-row">
        <Link className="wordmark" href="/" aria-label="Soloa home">
          Soloa
        </Link>
        <details className="mobile-module-menu">
          <summary aria-label={`Current module: ${activeItem.label}. Open module navigation`}>
            <span><small>Module</small><strong>{activeItem.label}</strong></span>
            <b>{String(activeIndex + 1).padStart(2, "0")} / {String(navigationItems.length).padStart(2, "0")}</b>
          </summary>
          <nav className="mobile-module-sheet" aria-label="Main modules">
            {navigationItems.map((item, index) => {
              const isActive = isActiveRoute(pathname, item.href);
              return <Link href={item.href} aria-current={isActive ? "page" : undefined} key={item.href}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.label}</strong>{isActive ? <small>Current</small> : null}</Link>;
            })}
          </nav>
        </details>
      </div>
    </header>
  );
}
