import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import styles from "./visual-synthesis.module.css";

export function InsightSummary({ finding, label = "Key Finding", status, children }: { finding: ReactNode; label?: string; status?: ReactNode; children?: ReactNode }) {
  return <section className={styles.insight}><div className={styles.insightHead}><span>{label}</span>{status}</div><div className={styles.finding}>{finding}</div>{children ? <div className={styles.explanation}>{children}</div> : null}</section>;
}

export function ExpandableDetails({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return <details className={styles.details} open={open}><summary>{title}<span aria-hidden="true">＋</span></summary><div className={styles.detailBody}>{children}</div></details>;
}

export function ScoreGrid({ items }: { items: Array<{ label: string; value: ReactNode; note?: ReactNode }> }) {
  return <div className={styles.scoreGrid}>{items.map((item) => <div className={styles.scoreItem} key={item.label}><span>{item.label}</span><strong>{item.value}</strong>{item.note ? <small>{item.note}</small> : null}</div>)}</div>;
}

export function KeyTakeaways({ items }: { items: Array<{ label: string; value: ReactNode; tone?: "success" | "warning" | "info" | "neutral" }> }) {
  return <div className={styles.takeaways}>{items.map((item) => <div className={styles.takeaway} key={item.label}><Badge variant={item.tone ?? "neutral"}>{item.label}</Badge><span>{item.value}</span></div>)}</div>;
}

export function OpportunityMatrix({ items }: { items: Array<{ title: string; fit: number; evidence: number; status?: ReactNode }> }) {
  return <div className={styles.matrix} role="list" aria-label="Opportunity matrix"><span className={styles.axisY}>Evidence ↑</span><span className={styles.axisX}>Founder Fit →</span>{items.map((item) => <div role="listitem" className={styles.matrixItem} style={{ left: `${Math.max(8, Math.min(86, item.fit * 10))}%`, bottom: `${Math.max(10, Math.min(82, item.evidence * 10))}%` }} key={item.title}><strong>{item.title}</strong>{item.status}</div>)}</div>;
}
