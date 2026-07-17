import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type BadgeVariant = "neutral" | "info" | "success" | "warning" | "danger";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  children: ReactNode;
};

export function Badge({ variant = "neutral", children, className, ...props }: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[`badge${variant}`], className)} {...props}>
      {children}
    </span>
  );
}
