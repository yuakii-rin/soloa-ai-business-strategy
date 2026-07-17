import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type EmptyStateProps = HTMLAttributes<HTMLDivElement> & {
  title: ReactNode;
  description: ReactNode;
  primaryAction: ReactNode;
  secondaryAction?: ReactNode;
};

export function EmptyState({
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div className={cx(styles.emptyState, className)} {...props}>
      <div className={styles.emptyMark} aria-hidden="true" />
      <h2 className={styles.emptyTitle}>{title}</h2>
      <p className={styles.emptyDescription}>{description}</p>
      <div className={styles.emptyActions}>
        {primaryAction}
        {secondaryAction}
      </div>
    </div>
  );
}
