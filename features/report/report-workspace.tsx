"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Badge, ProgressIndicator } from "@/components/ui";
import { MODEL_LABELS } from "@/features/launch/launch-data";
import { readReportData, type ReportData } from "./report-storage";
import styles from "./report.module.css";

function Chapter({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <section className={styles.section}><header><span>{number}</span><h2>{title}</h2></header>{children}</section>;
}

export function ReportWorkspace() {
  const data = useSyncExternalStore<ReportData | null>(() => () => undefined, readReportData, () => null);
  if (!data) return <main className={styles.report}><p>正在整理项目报告…</p></main>;

  const { project, path, brand, launch } = data;
  const date = new Intl.DateTimeFormat("zh-CN", { dateStyle: "long" }).format(new Date());
  const completed = [project, project?.market.opportunities.length, path?.confirmed, brand?.ready, launch].filter(Boolean).length;
  const customer = project?.market.customerSegments[0];
  const opportunity = project?.market.opportunities[0];
  const selectedPath = project?.path?.type ? MODEL_LABELS[project.path.type] : "尚未选择";

  return <main className={styles.report}>
    <div className={styles.toolbar}><Link href="/launch">← Back to Launch</Link><button type="button" onClick={() => window.print()}>Print / Save as PDF</button></div>

    <section className={styles.cover}>
      <div className={styles.wordmark}>Soloa</div>
      <div><p className={styles.subtitle}>Editorial Strategy Report · Executive Summary</p><h1>{project?.name || "未命名项目"}</h1><p className={styles.idea}>{project?.businessIdea.summary || "Business Idea 尚未填写"}</p><div className={styles.executiveCallout}><span>Recommended Direction</span><strong>{selectedPath}</strong><p>{project?.path.recommendation || "完成 Path 后生成推荐方向。"}</p></div></div>
      <dl><div><dt>Founder</dt><dd>{project?.founder.name || "未填写"}</dd></div><div><dt>Generated</dt><dd>{date}</dd></div><div><dt>Readiness</dt><dd>{completed}/5</dd></div></dl>
    </section>

    <Chapter number="01" title="Key Findings">
      <div className={styles.decisionBrief}><div><dt>Opportunity</dt><dd>{opportunity?.title || project?.businessIdea.solution}</dd></div><div><dt>Priority Customer</dt><dd>{customer?.name || project?.founder.targetMarket}</dd></div><div><dt>Strongest Evidence</dt><dd>{opportunity?.evidence.join("；") || project?.market.overview}</dd></div><div><dt>Main Risk</dt><dd>{opportunity?.risk || project?.market.risks[0]}</dd></div></div>
      <div className={styles.factGrid}><div><span>Founder Capacity</span><strong>{project?.founder.weeklyHours || 0}h / week</strong></div><div><span>Budget</span><strong>{project?.founder.currency} {project?.founder.budget.toLocaleString()}</strong></div><div><span>Customer Need</span><strong>{customer?.needs[0] || "待验证"}</strong></div><div><span>Confidence</span><strong>{project?.market.confidence || "low"}</strong></div></div>
    </Chapter>

    <Chapter number="02" title="Recommended Direction">
      <div className={styles.pathHero}><div><Badge variant={path?.confirmed ? "success" : "warning"}>{path?.confirmed ? "Confirmed" : "Direction"}</Badge><h3>{selectedPath}</h3><p>{project?.path.recommendation}</p></div><strong>{project?.path.scores.FounderFit || 0}/10<small>Founder Fit</small></strong></div>
      <div className={styles.brandFoundation}><div><span>Brand Direction</span><h3>{brand?.foundation.brandName || project?.name}</h3><p>{brand?.foundation.positioning || project?.brand.foundation.positioning}</p></div><div><span>Promise</span><p>{brand?.foundation.brandPromise || project?.brand.foundation.promise}</p></div><div><span>First Offer</span><p>{launch?.firstOffer.offerName || project?.launch.plan.offer}</p></div></div>
    </Chapter>

    <Chapter number="03" title="Action Plan">
      <div className={styles.feature}><Badge variant="info">First Move</Badge><h3>{launch?.firstOffer.offerName || "完成 First Offer"}</h3><p>{launch?.firstOffer.coreValue || project?.path.validationQuestions[0]}</p></div>
      {launch ? <div className={styles.timeline}>{launch.plan.map((week) => <article key={week.id}><span>{week.title}</span><div><Badge variant={week.completed ? "success" : "neutral"}>{week.phase}</Badge><h3>{week.goal}</h3><p>{week.expectedOutput}</p><small>{week.timeEstimate} · {week.costEstimate}</small></div></article>)}</div> : <p className={styles.missing}>Launch Plan 尚未完成。</p>}
      <div className={styles.finalDecision}><span>Next Decision</span><h3>{launch?.validation.nextDecision || "完成首次验证后，决定继续、调整或停止。"}</h3><ProgressIndicator current={completed} total={5} label="Project completion" /></div>
    </Chapter>

    <section className={styles.appendix}><details><summary><span>04</span><strong>Appendix</strong><small>Evidence, trade-offs & validation details</small><b>＋</b></summary><div className={styles.appendixBody}><div><h3>Evidence</h3><p>{opportunity?.evidence.join("；") || project?.market.overview}</p></div><div><h3>Trade-off</h3><p>{opportunity?.risk || project?.market.risks.join("；")}</p></div><div><h3>Validation</h3><p>{launch?.validation.keyAssumptions || project?.path.validationQuestions.join("；")}</p></div><div><h3>Pricing & Channels</h3><p>{launch ? `${launch.pricing.recommendedRange} · ${launch.channels.primaryChannel}` : project?.path.pricing}</p></div></div></details></section>
    <footer>Soloa · Editorial Strategy Report · Generated {date}</footer>
  </main>;
}
