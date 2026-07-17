import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type MetricTrend = {
  value: string;
  direction?: "up" | "down" | "neutral";
};

export type MetricCardProps = HTMLAttributes<HTMLElement> & {
  title: ReactNode;
  value: ReactNode;
  description?: ReactNode;
  trend?: MetricTrend;
};

export function MetricCard({
  title,
  value,
  description,
  trend,
  className,
  ...props
}: MetricCardProps) {
  return (
    <article className={cx(styles.metricCard, className)} {...props}>
      <h3 className={styles.metricTitle}>{title}</h3>
      <div className={styles.metricValue}>{value}</div>
      {description ? <p className={styles.metricDescription}>{description}</p> : null}
      {trend ? (
        <span className={cx(styles.trend, styles[`trend${trend.direction ?? "neutral"}`])}>
          {trend.value}
        </span>
      ) : null}
    </article>
  );
}
