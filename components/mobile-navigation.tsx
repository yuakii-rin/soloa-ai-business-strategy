"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/constants/navigation";

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <header className="mobile-header">
      <div className="mobile-brand-row">
        <Link className="wordmark" href="/" aria-label="Soloa home">
          Soloa
        </Link>
      </div>
      <nav className="mobile-nav" aria-label="Main modules">
        {navigationItems.map((item) => {
          const isActive = isActiveRoute(pathname, item.href);

          return (
            <Link
              className="nav-link"
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
