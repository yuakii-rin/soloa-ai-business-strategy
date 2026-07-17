import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type InfoBoxVariant = "info" | "success" | "warning" | "danger";

export type InfoBoxProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
  children: ReactNode;
  variant?: InfoBoxVariant;
};

export function InfoBox({
  title,
  children,
  variant = "info",
  className,
  ...props
}: InfoBoxProps) {
  return (
    <div
      className={cx(styles.infoBox, styles[`infoBox${variant}`], className)}
      role={variant === "danger" ? "alert" : "note"}
      {...props}
    >
      {title ? <strong className={styles.infoTitle}>{title}</strong> : null}
      <div className={styles.infoContent}>{children}</div>
    </div>
  );
}
