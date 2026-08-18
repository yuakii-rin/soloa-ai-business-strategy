"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/types/project";
import {
  Badge, Card, ComparisonTable, EmptyState, InfoBox, PageContainer,
  Section, SectionHeader, Tag,
} from "@/components/ui";
import { AnalysisCard } from "@/components/explore/analysis-card";
import { OpportunityCard } from "@/components/explore/opportunity-card";
import {
  competitionSummary, competitors, customerSegments, exploreSummary, marketFindings, opportunities, priorityCustomerDecision,
} from "./explore-data";
import {
  readExploreReactions, readHomeProject, saveExploreReactions,
  type ExploreReaction, type ExploreReactions,
} from "./explore-storage";
import styles from "./explore.module.css";
import { ExpandableDetails, InsightSummary, OpportunityMatrix } from "@/components/visual-synthesis";
import { EditorialCanvas } from "@/components/editorial-canvas";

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

  if (project === undefined) return <PageContainer className={styles.page}><EditorialCanvas /><p className={styles.loading}>正在读取 Home 数据…</p></PageContainer>;
  if (!project) {
    return (
      <PageContainer className={styles.page}>
        <EditorialCanvas />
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
      <EditorialCanvas />
      <header className={styles.pageHeader}>
        <div><span className={styles.eyebrow}>Explore · Market Decision</span><h1>{exploreSummary.opportunityVerdict}</h1><p>{project.businessIdea.summary} · {project.founder.targetMarket}</p></div>
        <div className={styles.status}><Badge variant="warning">Analysis in review</Badge><span>Last updated · {new Date(project.updatedAt).toLocaleDateString("zh-CN")}</span></div>
      </header>

      <Section><InsightSummary finding={exploreSummary.worthResearching} label="Opportunity Verdict｜机会结论" status={<Badge variant="info">Worth Testing｜值得测试</Badge>}><dl className={styles.decisionFramework}><div><dt>Why｜为什么</dt><dd>{exploreSummary.primaryOpportunity}</dd></div><div><dt>Compared With｜对标</dt><dd>相比复杂定制和低价走量，标准化小套装更适合当前预算与工时。</dd></div><div><dt>Evidence｜依据</dt><dd>现有数据同时支持实用、礼赠与手作质感需求，但没有原价购买记录。</dd></div><div><dt>Founder Fit｜个人匹配</dt><dd>{exploreSummary.founderAdvantage}</dd></div><div><dt>Main Risk｜主要风险</dt><dd>{exploreSummary.primaryConstraint}</dd></div><div><dt>Next Test｜下一步验证</dt><dd>{exploreSummary.nextResearchQuestion}</dd></div><div><dt>Confidence｜可信度</dt><dd><Badge>Medium｜中等</Badge></dd></div></dl></InsightSummary>
        <div className={styles.verdictGrid}><Card title="Priority Customer" description="优先用户"><strong>{exploreSummary.priorityCustomer}</strong></Card><Card title="Strongest Gap" description="最大市场空白"><strong>{exploreSummary.strongestGap}</strong></Card><Card title="Founder Advantage" description="创业者优势"><strong>{exploreSummary.founderAdvantage}</strong></Card><Card title="Main Constraint" description="主要限制"><strong>{exploreSummary.primaryConstraint}</strong></Card><Card title="Next Research Question" description="下一步需验证的问题"><strong>{exploreSummary.nextResearchQuestion}</strong></Card></div>
        <div className={styles.contextStrip}><span>Budget｜预算 <strong>{project.founder.currency} {project.founder.budget.toLocaleString()}</strong></span><span>Weekly Hours｜每周时间 <strong>{project.founder.weeklyHours}h</strong></span><span>Source｜来源 <strong>Home + Local Demo Data</strong></span></div>
      </Section>

      <Section>
        <SectionHeader title="Market" description="区分已知事实、基于事实的解释，以及仍需验证的假设。" />
        <div className={styles.cardGrid}>
          {marketFindings.slice(0, 5).map((insight) => <AnalysisCard insight={insight} key={insight.id} reaction={reactions[insight.id]} onReaction={(value) => updateReaction(insight.id, value)} />)}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Customers" description="以用户要完成的任务、替代行为和购买阻力为主，不使用空泛人口画像。" />
        <Card className={styles.priorityCard} title="Priority Customer｜优先用户" actions={<Badge variant="success">Priority 01</Badge>}><h3>{exploreSummary.priorityCustomer}</h3><dl className={styles.decisionFramework}><div><dt>Why｜为什么优先</dt><dd>{priorityCustomerDecision.why}</dd></div><div><dt>Compared With｜为什么不是其他用户群</dt><dd>{priorityCustomerDecision.comparedWith}</dd></div><div><dt>Evidence｜依据</dt><dd>{priorityCustomerDecision.evidence}</dd></div><div><dt>Main Risk｜主要风险</dt><dd>{priorityCustomerDecision.risk}</dd></div><div><dt>Next Test｜先验证什么</dt><dd>{priorityCustomerDecision.nextTest}</dd></div><div><dt>Confidence｜可信度</dt><dd><Badge>{priorityCustomerDecision.confidence}</Badge></dd></div></dl></Card>
        <div className={styles.segmentGrid}>
          {customerSegments.map((segment) => (
            <Card key={segment.name} title={segment.name} description={segment.context}>
              <div className={styles.needBarrier}><div><span>Primary Need｜核心需求</span><strong>{segment.needs[0]}</strong></div><div><span>Main Barrier｜主要阻碍</span><strong>{segment.barriers[0]}</strong></div></div><dl className={styles.customerList}>
                <div><dt>Buying Trigger｜购买触发点</dt><dd>{segment.buyingTrigger}</dd></div><div><dt>Current Alternative｜当前替代方案</dt><dd>{segment.alternatives[0]}</dd></div><div><dt>Willingness to Pay｜付费意愿</dt><dd>{segment.willingnessToPay}</dd></div><div><dt>Founder Fit｜个人匹配</dt><dd>{segment.founderFit}</dd></div>
                <div><dt>Confidence</dt><dd><Badge>{segment.confidence}</Badge></dd></div>
              </dl>
              <ExpandableDetails title="Supporting Detail｜详细内容"><dl className={styles.customerList}><div><dt>Pain Points｜痛点</dt><dd>{segment.painPoints.join("；")}</dd></div><div><dt>Jobs to Be Done｜待完成任务</dt><dd>{segment.jobs.map((item) => <Tag key={item}>{item}</Tag>)}</dd></div><div><dt>Behavior Contradiction｜言行差异</dt><dd>{segment.statedVsBehavior}</dd></div><div><dt>Evidence｜依据</dt><dd>{segment.evidence}</dd></div><div><dt>Assumptions｜假设</dt><dd>{segment.counterpoint}</dd></div></dl></ExpandableDetails>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Competition" description="同时查看直接竞争、间接替代与用户维持现状的行为。" />
        <Card title="Compact Comparison｜紧凑对标"><dl className={styles.summaryGrid}>{competitionSummary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></Card>
        <div className={styles.competitionDecisions}><InfoBox title="Gap Summary｜空白总结">规格克制、品质稳定、交付明确的小套装值得测试。</InfoBox><InfoBox title="What Not to Compete On｜不要竞争什么" variant="warning">不要用大量 SKU、持续现货和低价走量竞争。</InfoBox><InfoBox title="Possible Opening｜可能切口">以租房空间改善和轻礼赠场景表达“省心的手作质感”。</InfoBox></div>
        <ExpandableDetails title="Supporting Detail｜完整竞争表">
          <ComparisonTable title="Comparison Table" columns={competitionColumns} rows={competitionRows} />
        </ExpandableDetails>
        <Card title="Competition Summary" className={styles.visuallyHidden}>
          <dl className={styles.summaryGrid}>{competitionSummary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </Card>
      </Section>

      <Section>
        <SectionHeader title="Opportunities" description="机会按证据、竞争空白与 Founder Fit 展示；最终商业模式选择保留给 Path。" />
        <InfoBox title="Decision boundary">这里仅显示分析结果。Save、Question 与 Dismiss 只记录你的研究反应，不会选择商业模式。</InfoBox>
        <div className={styles.opportunityRanks}><Card title="Primary Opportunity｜首要机会" actions={<Badge variant="success">Strong Signal｜强信号</Badge>}><strong>{opportunities[0].title}</strong><p>{opportunities[0].competitiveGap}</p></Card><Card title="Secondary Opportunity｜次要机会" actions={<Badge variant="info">Worth Testing｜值得测试</Badge>}><strong>{opportunities[1].title}</strong><p>{opportunities[1].competitiveGap}</p></Card><Card title="Not Recommended Now｜当前不推荐" actions={<Badge variant="danger">Weak Fit｜当前不适合</Badge>}><strong>{opportunities[2].title}</strong><p>{opportunities[2].risk}</p></Card></div>
        <ExpandableDetails title="Opportunity Matrix｜机会矩阵"><OpportunityMatrix items={opportunities.map((item) => ({ title: item.title, fit: Math.round((item.fit.skills + item.fit.time + item.fit.budget) / 9 * 10), evidence: item.confidence === "High" ? 9 : item.confidence === "Medium" ? 6 : 3, status: <Badge variant={item.status === "Strong Signal" ? "success" : item.status === "Weak Fit" ? "danger" : "info"}>{item.status}</Badge> }))} /></ExpandableDetails>
        <div className={styles.opportunities}>
          {opportunities.map((opportunity) => <OpportunityCard opportunity={opportunity} project={project} key={opportunity.id} reaction={reactions[opportunity.id]} onReaction={(value) => updateReaction(opportunity.id, value)} />)}
        </div>
      </Section>
    </PageContainer>
  );
}
