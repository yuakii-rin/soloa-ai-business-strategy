"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/types/project";
import {
  Badge, Card, ComparisonTable, EmptyState, InfoBox, MetricCard, PageContainer,
  Section, SectionHeader, Tag,
} from "@/components/ui";
import { AnalysisCard } from "@/components/explore/analysis-card";
import { OpportunityCard } from "@/components/explore/opportunity-card";
import {
  competitionSummary, competitors, customerSegments, exploreSummary, marketFindings, opportunities,
} from "./explore-data";
import {
  readExploreReactions, readHomeProject, saveExploreReactions,
  type ExploreReaction, type ExploreReactions,
} from "./explore-storage";
import styles from "./explore.module.css";
import { ExpandableDetails, InsightSummary, OpportunityMatrix } from "@/components/visual-synthesis";

const competitionColumns = [
  { key: "name", title: "Name" }, { key: "type", title: "Type" }, { key: "offer", title: "Offer" },
  { key: "pricing", title: "Pricing" }, { key: "positioning", title: "Positioning" },
  { key: "channel", title: "Channel" }, { key: "strength", title: "Strength" }, { key: "weakness", title: "Weakness" },
] as const;

const competitionRows = competitors.map((item) => ({ id: item.id, cells: item }));

export function ExploreWorkspace() {
  const [project, setProject] = useState<Project | null | undefined>(undefined);
  const [reactions, setReactions] = useState<ExploreReactions>({});

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setProject(readHomeProject());
      setReactions(readExploreReactions());
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  function updateReaction(id: string, value: ExploreReaction) {
    const next = { ...reactions, [id]: value };
    setReactions(next);
    saveExploreReactions(next, project ?? undefined);
  }

  if (project === undefined) return <PageContainer><p className={styles.loading}>正在读取 Home 数据…</p></PageContainer>;
  if (!project) {
    return (
      <PageContainer>
        <EmptyState
          title="尚未找到可分析的项目"
          description="请先返回 Home 保存 Business Idea 与 Founder Profile。Explore 不会在缺少输入时生成误导性的分析。"
          primaryAction={<Link className={styles.linkButton} href="/">Back to Home</Link>}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className={styles.page}>
      <header className={styles.pageHeader}>
        <div><span className={styles.eyebrow}>Explore · Market judgment</span><h1>{exploreSummary.worthResearching}</h1><p>把有限的市场资料整理成可检验的判断，聚焦机会、限制与仍缺少的证据。</p></div>
        <div className={styles.status}><Badge variant="warning">Analysis in review</Badge><span>Last updated · {new Date(project.updatedAt).toLocaleDateString("zh-CN")}</span></div>
      </header>

      <Section>
        <InsightSummary finding={exploreSummary.primaryOpportunity} label="Explore verdict" status={<Badge variant="info">Worth Researching</Badge>}>
          <dl className={styles.summaryGrid}><div><dt>Primary Constraint</dt><dd>{exploreSummary.primaryConstraint}</dd></div><div><dt>Next Action</dt><dd>优先验证最高 Founder Fit 机会的真实购买信号。</dd></div></dl>
        </InsightSummary>
        <SectionHeader title="Context" description="当前分析上下文来自 Home；结论来自本地 Demo Data，不调用搜索或 AI。" />
        <div className={styles.metrics}>
          <MetricCard title="Budget" value={`${project.founder.currency} ${project.founder.budget.toLocaleString()}`} />
          <MetricCard title="Weekly Hours" value={`${project.founder.weeklyHours}h`} />
        </div>
        <p className={styles.contextLine}><strong>{project.businessIdea.summary}</strong> · {project.founder.targetMarket}</p>
      </Section>

      <Section>
        <SectionHeader title="Market" description="区分已知事实、基于事实的解释，以及仍需验证的假设。" />
        <div className={styles.cardGrid}>
          {marketFindings.map((insight) => <AnalysisCard insight={insight} key={insight.id} reaction={reactions[insight.id]} onReaction={(value) => updateReaction(insight.id, value)} />)}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Customers" description="以用户要完成的任务、替代行为和购买阻力为主，不使用空泛人口画像。" />
        <div className={styles.segmentGrid}>
          {customerSegments.map((segment) => (
            <Card key={segment.name} title={segment.name} description={segment.context}>
              <div className={styles.needBarrier}><div><span>Needs</span><strong>{segment.needs[0]}</strong></div><div><span>Primary Barrier</span><strong>{segment.barriers[0]}</strong></div></div><dl className={styles.customerList}>
                <div><dt>Jobs to Be Done</dt><dd>{segment.jobs.map((item) => <Tag key={item}>{item}</Tag>)}</dd></div>
                <div><dt>Buying Motivation</dt><dd>{segment.buyingMotivation.join("；")}</dd></div>
                <div><dt>Confidence</dt><dd><Badge>{segment.confidence}</Badge></dd></div>
              </dl>
              <InfoBox title="Stated Need vs. Behavior" variant="warning">{segment.statedVsBehavior}</InfoBox>
              <ExpandableDetails title="Pain Points, Alternatives & Evidence"><dl className={styles.customerList}><div><dt>Pain Points</dt><dd>{segment.painPoints.join("；")}</dd></div><div><dt>All Barriers</dt><dd>{segment.barriers.join("；")}</dd></div><div><dt>Price Sensitivity</dt><dd>{segment.priceSensitivity}</dd></div><div><dt>Unmet Needs</dt><dd>{segment.unmetNeeds}</dd></div><div><dt>Current Alternatives</dt><dd>{segment.alternatives.join("；")}</dd></div><div><dt>Evidence</dt><dd>{segment.evidence}</dd></div><div><dt>Counterpoint</dt><dd>{segment.counterpoint}</dd></div></dl></ExpandableDetails>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Competition" description="同时查看直接竞争、间接替代与用户维持现状的行为。" />
        <ComparisonTable title="Comparison Table" columns={competitionColumns} rows={competitionRows} />
        <Card title="Competition Summary">
          <dl className={styles.summaryGrid}>{competitionSummary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </Card>
      </Section>

      <Section>
        <SectionHeader title="Opportunities" description="机会按证据、竞争空白与 Founder Fit 展示；最终商业模式选择保留给 Path。" />
        <InfoBox title="Decision boundary">这里仅显示分析结果。Save、Question 与 Dismiss 只记录你的研究反应，不会选择商业模式。</InfoBox>
        <OpportunityMatrix items={opportunities.map((item) => ({ title: item.title, fit: Math.round((item.fit.skills + item.fit.time + item.fit.budget) / 9 * 10), evidence: item.confidence === "High" ? 9 : item.confidence === "Medium" ? 6 : 3, status: <Badge variant={item.status === "Strong Signal" ? "success" : item.status === "Weak Fit" ? "danger" : "info"}>{item.status}</Badge> }))} />
        <div className={styles.opportunities}>
          {opportunities.map((opportunity) => <OpportunityCard opportunity={opportunity} project={project} key={opportunity.id} reaction={reactions[opportunity.id]} onReaction={(value) => updateReaction(opportunity.id, value)} />)}
        </div>
      </Section>
    </PageContainer>
  );
}
