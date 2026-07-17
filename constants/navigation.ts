export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "Path", href: "/path" },
  { label: "Brand", href: "/brand" },
  { label: "Launch", href: "/launch" },
] as const;

export type NavigationItem = (typeof navigationItems)[number];
