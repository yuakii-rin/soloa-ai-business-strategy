import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type ScoreBarProps = HTMLAttributes<HTMLDivElement> & {
  label: ReactNode;
  value: number;
};

export function ScoreBar({ label, value, className, ...props }: ScoreBarProps) {
  const score = Math.min(10, Math.max(0, value));
  const level = score <= 3 ? "low" : score <= 7 ? "medium" : "high";

  return (
    <div className={cx(styles.scoreBar, className)} {...props}>
      <div className={styles.scoreHeader}>
        <span>{label}</span>
        <strong>{score}/10</strong>
      </div>
      <div
        className={styles.scoreTrack}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={10}
        aria-valuenow={score}
        aria-label={typeof label === "string" ? label : "Score"}
      >
        <span
          className={cx(styles.scoreFill, styles[`score${level}`])}
          style={{ width: `${score * 10}%` }}
        />
      </div>
    </div>
  );
}
