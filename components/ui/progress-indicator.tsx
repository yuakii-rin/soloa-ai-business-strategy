import type { HTMLAttributes } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type ProgressIndicatorProps = HTMLAttributes<HTMLDivElement> & {
  current: number;
  total: number;
  label?: string;
};

export function ProgressIndicator({
  current,
  total,
  label = "Progress",
  className,
  ...props
}: ProgressIndicatorProps) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(safeTotal, Math.max(0, current));
  const percentage = (safeCurrent / safeTotal) * 100;

  return (
    <div className={cx(styles.progress, className)} {...props}>
      <div className={styles.progressHeader}>
        <span>{label}</span>
        <span>{safeCurrent} / {safeTotal}</span>
      </div>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={safeCurrent}
      >
        <span className={styles.progressFill} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
