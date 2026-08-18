"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Button, Card, Divider, EmptyState, InfoBox, Input, MetricCard, PageContainer, ProgressIndicator, RadioGroup, Section, SectionHeader, Select, Switch, Tag, Textarea } from "@/components/ui";
import { ChannelComparison } from "@/components/launch/channel-comparison";
import { LaunchWeekCard } from "@/components/launch/launch-week-card";
import type { Project } from "@/types/project";
import { CHANNEL_COMPARISONS, createDemoLaunchDraft, MODEL_LABELS } from "./launch-data";
import { getLaunchReadiness, readLaunchContext, saveLaunchDraft } from "./launch-storage";
import type { ChannelsDraft, FirstOfferDraft, LaunchDraft, PricingDraft, ValidationDraft } from "./launch-types";
import styles from "./launch.module.css";
import { ExpandableDetails, InsightSummary } from "@/components/visual-synthesis";
import { EditorialCanvas } from "@/components/editorial-canvas";

const channelOptions = CHANNEL_COMPARISONS.map(({ name }) => ({ label: name, value: name }));
const offerTypes = Object.entries(MODEL_LABELS).map(([value, label]) => ({ value, label }));
const decisionOptions = [
  { value: "ready", label: "Ready to Launch", description: "只有你确认已接受当前范围、成本和验证标准后才能选择。" },
  { value: "revision", label: "Needs Revision", description: "继续修改 Offer、Pricing、Channels 或验证标准。" },
  { value: "not-ready", label: "Not Ready", description: "当前条件不足，暂不进入第一次上线。" },
];

function formattedDate(value: string) {
  if (!value) return "尚未保存";
  return new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function lines(value: string) { return value.split("\n").map((item) => item.trim()).filter(Boolean); }
function joined(value: string[]) { return value.join("\n"); }

export function LaunchWorkspace() {
  const [project, setProject] = useState<Project | null>(null);
  const [draft, setDraft] = useState<LaunchDraft | null>(null);
  const [pathConfirmed, setPathConfirmed] = useState(false);
  const [brandReady, setBrandReady] = useState(false);
  const [alternative, setAlternative] = useState<Project["path"]["type"] | null>(null);
  const [mainRisk, setMainRisk] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [showAssumptions, setShowAssumptions] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const context = readLaunchContext();
      setProject(context.project);
      setPathConfirmed(context.pathConfirmed);
      setBrandReady(context.brandReady);
      setAlternative(context.alternativePath);
      setMainRisk(context.mainRisk);
      if (context.project) setDraft(context.draft ?? createDemoLaunchDraft(context.project));
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!loaded) return null;
  if (!project || !pathConfirmed) {
    return <PageContainer className={styles.workspace}><EditorialCanvas /><EmptyState title="请先确认商业路径" description="Launch 需要读取 Path 中主动确认的 Selected Path、Alternative、Main Risk 与 Validation Questions。确认前不会进入完整 Launch Planner。" primaryAction={<Link className={styles.linkButton} href="/path">Back to Path</Link>} /></PageContainer>;
  }
  if (!brandReady) {
    return <PageContainer className={styles.workspace}><EditorialCanvas /><EmptyState title="请先将 Brand 标记为 Ready" description="第一次上线需要稳定的 Brand Foundation 与 Messaging。请返回 Brand 完成检查并主动标记 Ready，之后才能进入完整 Launch Planner。" primaryAction={<Link className={styles.linkButton} href="/brand">Back to Brand</Link>} /></PageContainer>;
  }
  if (!draft) return null;

  const activeProject = project;
  const activeDraft = draft;
  const readiness = getLaunchReadiness(activeDraft, pathConfirmed, brandReady);
  const targetCustomer = activeDraft.firstOffer.targetCustomer || activeProject.market.customerSegments[0]?.name || activeProject.founder.targetMarket;
  const updateOffer = <K extends keyof FirstOfferDraft>(key: K, value: FirstOfferDraft[K]) => setDraft({ ...activeDraft, firstOffer: { ...activeDraft.firstOffer, [key]: value }, validation: { ...activeDraft.validation, decision: "revision" } });
  const updatePricing = <K extends keyof PricingDraft>(key: K, value: PricingDraft[K]) => setDraft({ ...activeDraft, pricing: { ...activeDraft.pricing, [key]: value }, validation: { ...activeDraft.validation, decision: "revision" } });
  const updateChannels = <K extends keyof ChannelsDraft>(key: K, value: ChannelsDraft[K]) => setDraft({ ...activeDraft, channels: { ...activeDraft.channels, [key]: value }, validation: { ...activeDraft.validation, decision: "revision" } });
  const updateValidation = <K extends keyof ValidationDraft>(key: K, value: ValidationDraft[K]) => setDraft({ ...activeDraft, validation: { ...activeDraft.validation, [key]: value } });

  function persist() {
    const saved = saveLaunchDraft(activeProject, activeDraft);
    setProject(saved.project);
    setDraft(saved.draft);
    setMessage("Launch Planner 已保存到当前浏览器。刷新后会恢复本次进度。");
  }

  function reset() {
    const next = createDemoLaunchDraft(activeProject);
    setDraft(next);
    setMessage("已恢复 Demo Launch 假设；尚未保存。Ready to Launch 已取消。");
  }

  function chooseDecision(value: string) {
    if (value === "ready" && !readiness.canConfirm) {
      setMessage("请先完成全部 Launch Readiness 检查，再主动确认 Ready to Launch。");
      return;
    }
    updateValidation("decision", value as ValidationDraft["decision"]);
    setMessage(value === "ready" ? "你已主动确认 Ready to Launch。请保存以保留此状态。" : "Launch 状态已更新，请保存。 ");
  }

  return (
    <PageContainer className={styles.workspace}>
      <EditorialCanvas />
      <header className={styles.pageHeader}>
        <div><span className={styles.eyebrow}>Launch · First market test</span><h1>{activeDraft.firstOffer.offerName || "Build the smallest credible launch."}</h1><p>把已确认的商业路径与品牌基础，收敛成一个低成本、可执行、可验证的第一次市场测试。</p></div>
        <Badge variant={readiness.readyToLaunch ? "success" : readiness.canConfirm ? "info" : "warning"}>{readiness.readyToLaunch ? "Ready to Launch" : readiness.canConfirm ? "Ready for Decision" : "In Progress"}</Badge>
      </header>

      <InsightSummary label="Launch Direction｜启动方向" finding={activeDraft.firstOffer.coreValue} status={<Badge variant={readiness.readyToLaunch ? "success" : "warning"}>{readiness.completed}/6 ready</Badge>}><dl className={styles.decisionFacts}><div><dt>First Offer</dt><dd>{activeDraft.firstOffer.offerName}</dd></div><div><dt>Target Customer</dt><dd>{targetCustomer}</dd></div><div><dt>Price Range</dt><dd>{activeDraft.pricing.recommendedRange}</dd></div><div><dt>Primary Channel</dt><dd>{activeDraft.channels.primaryChannel}</dd></div><div><dt>Launch Readiness</dt><dd>{readiness.completed}/6 checks</dd></div><div><dt>Next Action</dt><dd>{activeDraft.validation.nextDecision}</dd></div></dl></InsightSummary>

      <InfoBox title="Local first">所有编辑仅保存在当前浏览器。清除浏览器数据可能导致 Launch 计划丢失。</InfoBox>

      <Section>
        <SectionHeader title="Overview" description="快速确认 Launch 使用的上游决定、当前约束与完成状态。" />
        <div className={styles.metricGrid}>
          <MetricCard title="Selected Path" value={MODEL_LABELS[activeProject.path.type]} description={activeProject.path.recommendation} />
          <MetricCard title="Brand Status" value="Ready" description={activeProject.brand.foundation.positioning} />
          <MetricCard title="Target Customer" value={targetCustomer} description={activeProject.market.opportunities[0]?.title || "Opportunity 尚未命名"} />
          <MetricCard title="Budget" value={`${activeProject.founder.currency} ${activeProject.founder.budget}`} description="Founder input" />
          <MetricCard title="Weekly Hours" value={`${activeProject.founder.weeklyHours} hours`} description="Founder input" />
          <MetricCard title="Primary Goal" value={activeProject.goals.primary} description={activeProject.goals.timeframe} />
        </div>
        <div className={styles.summaryGrid}>
          <Card title="Launch Summary"><p><strong>当前最适合推出什么</strong></p><p>{activeDraft.firstOffer.offerName}</p><Divider /><p><strong>为什么现在适合测试</strong></p><p>{activeProject.path.recommendation}</p><Divider /><p><strong>当前最大限制</strong></p><p>{mainRisk || activeProject.constraints.operations[0] || "尚未记录"}</p></Card>
          <Card title="Launch Readiness" actions={<Badge variant={readiness.completed === 6 ? "success" : "warning"}>{readiness.completed}/6</Badge>}>
            <ProgressIndicator current={readiness.completed} total={6} label="Launch readiness" />
            <div className={styles.checkList}>{readiness.checks.map((check) => <div key={check.label}><Badge variant={check.complete ? "success" : "neutral"}>{check.complete ? "Complete" : "Incomplete"}</Badge><span>{check.label}</span></div>)}</div>
          </Card>
        </div>
        <div className={styles.metaRow}><span><strong>Alternative</strong> {alternative ? MODEL_LABELS[alternative] : "未保存"}</span><span><strong>Last updated</strong> {formattedDate(activeDraft.lastUpdated)}</span></div>
      </Section>

      <Section>
        <SectionHeader title="First Offer" description="第一版只保留一个商业模式和最小可信范围，并明确暂时不做的内容。" actions={<Badge>First Offer</Badge>} />
        <div className={styles.offerSummary}><div><span>Offer</span><strong>{activeDraft.firstOffer.offerName}</strong></div><div><span>Audience</span><strong>{targetCustomer}</strong></div><div><span>Core Value</span><strong>{activeDraft.firstOffer.coreValue}</strong></div><div><span>Included</span><p>{activeDraft.firstOffer.included}</p></div><div><span>Excluded</span><p>{activeDraft.firstOffer.excluded}</p></div><div><span>Delivery</span><p>{activeDraft.firstOffer.deliveryMethod}</p></div><div><span>Setup Time</span><strong>{activeDraft.firstOffer.estimatedSetupTime}</strong></div><div><span>Weekly Time</span><strong>{activeDraft.firstOffer.estimatedWeeklyDeliveryTime}</strong></div></div>
        <ExpandableDetails title="Edit First Offer details｜编辑详细范围"><Card><div className={styles.formGrid}>
          <Input label="Offer Name" value={activeDraft.firstOffer.offerName} onChange={(event) => updateOffer("offerName", event.currentTarget.value)} />
          <Select label="Offer Type" value={activeDraft.firstOffer.offerType} options={offerTypes} onChange={(event) => updateOffer("offerType", event.currentTarget.value)} />
          <Input label="Target Customer" value={activeDraft.firstOffer.targetCustomer} onChange={(event) => updateOffer("targetCustomer", event.currentTarget.value)} />
          <Textarea label="Core Value" value={activeDraft.firstOffer.coreValue} onChange={(event) => updateOffer("coreValue", event.currentTarget.value)} />
          <Textarea label="Included" helperText="只写第一次交付必需的内容。" value={activeDraft.firstOffer.included} onChange={(event) => updateOffer("included", event.currentTarget.value)} />
          <Textarea label="Excluded" helperText="明确本轮不做的定制、扩展或长期服务。" value={activeDraft.firstOffer.excluded} onChange={(event) => updateOffer("excluded", event.currentTarget.value)} />
          <Textarea label="Minimum Viable Scope" value={activeDraft.firstOffer.minimumViableScope} onChange={(event) => updateOffer("minimumViableScope", event.currentTarget.value)} />
          <Input label="Delivery Method" value={activeDraft.firstOffer.deliveryMethod} onChange={(event) => updateOffer("deliveryMethod", event.currentTarget.value)} />
          <Input label="Estimated Setup Time" value={activeDraft.firstOffer.estimatedSetupTime} onChange={(event) => updateOffer("estimatedSetupTime", event.currentTarget.value)} />
          <Input label="Estimated Weekly Delivery Time" value={activeDraft.firstOffer.estimatedWeeklyDeliveryTime} onChange={(event) => updateOffer("estimatedWeeklyDeliveryTime", event.currentTarget.value)} />
        </div></Card></ExpandableDetails>
      </Section>

      <Section>
        <SectionHeader title="Pricing" description="使用 Founder 的 currency 做方向性成本与价格记录。所有早期数值都需要用真实报价与交付时间复核。" actions={<Switch checked={showAssumptions} onCheckedChange={setShowAssumptions} label="Show Demo Assumptions" />} />
        <div className={styles.priceCards}><MetricCard title="Material Cost" value={`${activeDraft.pricing.currency} ${activeDraft.pricing.materialCost}`} description="Demo Assumption｜演示假设" /><MetricCard title="Tool Cost" value={`${activeDraft.pricing.currency} ${activeDraft.pricing.toolCost}`} description="Demo Assumption｜演示假设" /><MetricCard title="Platform Cost" value={`${activeDraft.pricing.currency} ${activeDraft.pricing.platformCost}`} description="Demo Assumption｜演示假设" /><MetricCard title="Time Cost" value={`${activeDraft.pricing.currency} ${activeDraft.pricing.timeCost}`} description="Demo Assumption｜演示假设" /><MetricCard title="Total Cost" value={activeDraft.pricing.estimatedTotalCost} description="Demo Assumption｜演示假设" /><MetricCard title="Minimum Price" value={`${activeDraft.pricing.currency} ${activeDraft.pricing.minimumViablePrice}`} description="User Input｜用户输入" /><MetricCard title="Recommended Range" value={activeDraft.pricing.recommendedRange} description="User Input｜用户输入" /><MetricCard title="Margin Estimate" value={activeDraft.pricing.marginEstimate} description="Directional｜方向性判断" /></div>
        {showAssumptions ? <InfoBox variant="warning" title="Demo Assumption">Material、Tool、Platform、Time Cost 与 Estimated Total Cost 是 Demo 假设；Currency、预算与业务目标来自 Founder 输入。所有数值均可修改。</InfoBox> : null}
        <ExpandableDetails title="Edit cost assumptions｜编辑成本假设"><Card><div className={styles.formGrid}>
          <Input label="Currency" value={activeDraft.pricing.currency} readOnly helperText="读取自 Founder Profile。" />
          <Input label="Material Cost" value={activeDraft.pricing.materialCost} onChange={(event) => updatePricing("materialCost", event.currentTarget.value)} />
          <Input label="Tool Cost" value={activeDraft.pricing.toolCost} onChange={(event) => updatePricing("toolCost", event.currentTarget.value)} />
          <Input label="Platform Cost" value={activeDraft.pricing.platformCost} onChange={(event) => updatePricing("platformCost", event.currentTarget.value)} />
          <Input label="Time Cost" value={activeDraft.pricing.timeCost} onChange={(event) => updatePricing("timeCost", event.currentTarget.value)} />
          <Input label="Estimated Total Cost" value={activeDraft.pricing.estimatedTotalCost} onChange={(event) => updatePricing("estimatedTotalCost", event.currentTarget.value)} />
          <Textarea label="Pricing Logic" value={activeDraft.pricing.pricingLogic} onChange={(event) => updatePricing("pricingLogic", event.currentTarget.value)} />
          <Input label="Recommended Range" value={activeDraft.pricing.recommendedRange} onChange={(event) => updatePricing("recommendedRange", event.currentTarget.value)} />
          <Input label="Minimum Viable Price" value={activeDraft.pricing.minimumViablePrice} onChange={(event) => updatePricing("minimumViablePrice", event.currentTarget.value)} />
          <Textarea label="Margin Estimate" helperText="只做方向性说明，不承诺精确利润。" value={activeDraft.pricing.marginEstimate} onChange={(event) => updatePricing("marginEstimate", event.currentTarget.value)} />
          <Textarea label="Pricing Assumptions" value={activeDraft.pricing.pricingAssumptions} onChange={(event) => updatePricing("pricingAssumptions", event.currentTarget.value)} />
        </div></Card></ExpandableDetails>
      </Section>

      <Section>
        <SectionHeader title="Channels" description="比较首轮可用渠道，只选择能在当前预算与时间内获得反馈的最小组合，不连接任何平台。" />
        <div className={styles.channelRoles}><div><span>Primary Channel</span><strong>{activeDraft.channels.primaryChannel}</strong></div><div><span>Secondary Channel</span><strong>{activeDraft.channels.secondaryChannel}</strong></div><div><span>Content Channel</span><strong>{activeDraft.channels.contentChannel}</strong></div><div><span>Sales Channel</span><strong>{activeDraft.channels.salesChannel}</strong></div></div>
        <ExpandableDetails title="Edit channel roles｜编辑渠道角色"><Card><div className={styles.formGrid}>
          <Select label="Primary Channel" value={activeDraft.channels.primaryChannel} options={channelOptions} onChange={(event) => updateChannels("primaryChannel", event.currentTarget.value)} />
          <Select label="Secondary Channel" value={activeDraft.channels.secondaryChannel} options={channelOptions} onChange={(event) => updateChannels("secondaryChannel", event.currentTarget.value)} />
          <Select label="Content Channel" value={activeDraft.channels.contentChannel} options={[...channelOptions, { label: "None yet", value: "None yet" }]} onChange={(event) => updateChannels("contentChannel", event.currentTarget.value)} />
          <Select label="Sales Channel" value={activeDraft.channels.salesChannel} options={channelOptions} onChange={(event) => updateChannels("salesChannel", event.currentTarget.value)} />
          <Textarea label="Why It Fits" value={activeDraft.channels.whyItFits} onChange={(event) => updateChannels("whyItFits", event.currentTarget.value)} />
          <Input label="Setup Cost" value={activeDraft.channels.setupCost} onChange={(event) => updateChannels("setupCost", event.currentTarget.value)} />
          <Input label="Time Requirement" value={activeDraft.channels.timeRequirement} onChange={(event) => updateChannels("timeRequirement", event.currentTarget.value)} />
          <Textarea label="Main Risk" value={activeDraft.channels.mainRisk} onChange={(event) => updateChannels("mainRisk", event.currentTarget.value)} />
          <Textarea label="What Not to Use Yet" value={activeDraft.channels.whatNotToUseYet} onChange={(event) => updateChannels("whatNotToUseYet", event.currentTarget.value)} />
        </div></Card></ExpandableDetails>
        <ChannelComparison items={CHANNEL_COMPARISONS} selected={[activeDraft.channels.primaryChannel, activeDraft.channels.secondaryChannel, activeDraft.channels.contentChannel, activeDraft.channels.salesChannel]} />
      </Section>

      <Section>
        <SectionHeader title="30-Day Plan" description="四周只完成准备、构建、发布与学习；可编辑任务并勾选完成状态。" actions={<Badge>30-Day Launch Plan</Badge>} />
        <div className={styles.planGrid}>{activeDraft.plan.map((week, index) => <LaunchWeekCard key={week.id} week={week} onChange={(next) => { const plan = [...activeDraft.plan]; plan[index] = next; setDraft({ ...activeDraft, plan, validation: { ...activeDraft.validation, decision: "revision" } }); }} />)}</div>
      </Section>

      <Section>
        <SectionHeader title="Validation" description="先定义什么证据支持继续、调整或停止，再开始第一次市场测试。商业成功不会由系统自动判断。" />
        <div className={styles.validationSignals}><article><span>Success</span><strong>Success Signal</strong><p>{activeDraft.validation.successSignal}</p></article><article><span>Adjust</span><strong>Adjust Signal</strong><p>{activeDraft.validation.adjustSignal}</p></article><article><span>Stop</span><strong>Stop Signal</strong><p>{activeDraft.validation.stopSignal}</p></article></div>
        <div className={styles.reviewStrip}><div><span>Review Date</span><strong>{activeDraft.validation.reviewDate}</strong></div><div><span>Next Decision</span><strong>{activeDraft.validation.nextDecision}</strong></div></div>
        <div className={styles.twoColumn}>
          <Card title="Assumptions & Questions"><p className={styles.muted}>{activeDraft.validation.validationQuestions[0]}</p><ExpandableDetails title="Edit assumptions, questions & metrics"><div className={styles.stack}><Textarea label="Key Assumptions" value={activeDraft.validation.keyAssumptions} onChange={(event) => updateValidation("keyAssumptions", event.currentTarget.value)} /><Textarea label="Validation Questions" helperText="每行一个问题。" value={joined(activeDraft.validation.validationQuestions)} onChange={(event) => updateValidation("validationQuestions", lines(event.currentTarget.value))} /><Textarea label="Success Metrics" helperText="每行一个可观察指标。" value={joined(activeDraft.validation.successMetrics)} onChange={(event) => updateValidation("successMetrics", lines(event.currentTarget.value))} /></div></ExpandableDetails></Card>
          <Card title="Signals"><div className={styles.stack}><Textarea label="Success Signal" value={activeDraft.validation.successSignal} onChange={(event) => updateValidation("successSignal", event.currentTarget.value)} /><Textarea label="Adjust Signal" value={activeDraft.validation.adjustSignal} onChange={(event) => updateValidation("adjustSignal", event.currentTarget.value)} /><Textarea label="Stop Signal" value={activeDraft.validation.stopSignal} onChange={(event) => updateValidation("stopSignal", event.currentTarget.value)} /></div></Card>
          <Card title="Decision Criteria"><div className={styles.stack}><Textarea label="Continue Criteria" value={joined(activeDraft.validation.continueCriteria)} onChange={(event) => updateValidation("continueCriteria", lines(event.currentTarget.value))} /><Textarea label="Adjust Criteria" value={joined(activeDraft.validation.adjustCriteria)} onChange={(event) => updateValidation("adjustCriteria", lines(event.currentTarget.value))} /><Textarea label="Stop Criteria" value={joined(activeDraft.validation.stopCriteria)} onChange={(event) => updateValidation("stopCriteria", lines(event.currentTarget.value))} /></div></Card>
          <Card title="Review"><div className={styles.stack}><Input type="date" label="Review Date" value={activeDraft.validation.reviewDate} onChange={(event) => updateValidation("reviewDate", event.currentTarget.value)} /><Textarea label="Next Decision" value={activeDraft.validation.nextDecision} onChange={(event) => updateValidation("nextDecision", event.currentTarget.value)} /><RadioGroup name="launch-decision" label="Launch Status" options={decisionOptions.map((option) => ({ ...option, disabled: option.value === "ready" && !readiness.canConfirm }))} value={activeDraft.validation.decision} onValueChange={chooseDecision} /></div></Card>
        </div>
        <Divider />
        <div className={styles.readinessFooter}><div><strong>Launch readiness</strong><p>{readiness.readyToLaunch ? "你已主动确认当前方案可以进入第一次上线。" : readiness.canConfirm ? "全部检查已完成，请由你决定是否 Ready to Launch。" : "仍有必要字段未完成；系统不会替你确认上线。"}</p></div><div className={styles.tags}>{readiness.checks.map((check) => <Tag key={check.label}>{check.complete ? "✓" : "○"} {check.label}</Tag>)}</div></div>
      </Section>

      {message ? <InfoBox variant={readiness.readyToLaunch ? "success" : "info"} aria-live="polite">{message}</InfoBox> : null}
      <div className={styles.actions}><Button onClick={persist}>Save Launch</Button><Button variant="secondary" onClick={reset}>Reset to Demo</Button>{readiness.readyToLaunch ? <Link className={styles.linkButton} href="/report">View Report</Link> : null}</div>
    </PageContainer>
  );
}
