"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Badge, Button, Card, ComparisonTable, EmptyState, InfoBox, MetricCard,
  PageContainer, ProgressIndicator, RadioGroup, ScoreBar, Section, SectionHeader, Tag,
  type ComparisonColumn, type ComparisonRow,
} from "@/components/ui";
import { demoProject } from "@/data/demo/demo-project";
import type { BusinessModel, BusinessModelScores, BusinessModelType, Project } from "@/types/project";
import {
  BUSINESS_MODELS, MODEL_GUIDANCE, MODEL_LABELS, PRESET_LABELS,
  PRESET_WEIGHTS, WEIGHT_LABELS, type PathPreset, type PathWeights,
} from "./path-data";
import { getPathRecommendation, rankBusinessModels, type RankedBusinessModel } from "./lib/path-scoring";
import {
  confirmProjectPath, DEFAULT_PATH_SETTINGS, hasExploreData, readHomeProject,
  readPathSettings, readSavedOpportunityCount, savePathSettings, type PathSettings,
} from "./path-storage";
import styles from "./path.module.css";
import { ExpandableDetails, InsightSummary, ScoreGrid } from "@/components/visual-synthesis";
import { EditorialCanvas } from "@/components/editorial-canvas";

const SCORE_DIMENSIONS: readonly (keyof BusinessModelScores)[] = ["Demand", "StartupCost", "TimeRequired", "ProfitPotential", "Scalability", "FounderFit", "SpeedToTest", "OperationalComplexity", "Risk"];
const SHORT_LABELS: Record<keyof BusinessModelScores, string> = { Demand: "Demand｜需求", StartupCost: "Cost｜成本", TimeRequired: "Time｜时间", ProfitPotential: "Profit｜利润潜力", Scalability: "Scalability｜可规模化程度", FounderFit: "Founder Fit｜个人匹配度", SpeedToTest: "Speed to Test｜验证速度", OperationalComplexity: "Operational Complexity｜运营复杂度", Risk: "Risk｜风险" };
const SCORE_EXPLANATIONS: Record<keyof BusinessModelScores, string> = {
  Demand: "目标市场对这类价值的需求强度。", StartupCost: "开始验证所需的资金投入；越高代表成本越高。", TimeRequired: "持续运营需要的时间；越高代表更耗时。", ProfitPotential: "形成健康利润空间的潜力。", Scalability: "收入增长时减少同步增加人工的能力。", FounderFit: "结合技能、经验、资源和工作偏好后的适配度。", SpeedToTest: "用低成本获得真实反馈的速度。", OperationalComplexity: "交付、库存、协作等运营复杂度；越高越复杂。", Risk: "需求、交付和收入不确定性；越高风险越高。",
};

function RecommendationCard({ label, model, project }: { label: "Best Fit" | "Alternative" | "Not Yet"; model: RankedBusinessModel; project: Project }) {
  const guidance = MODEL_GUIDANCE[model.type];
  const founderNote = model.scores.FounderFit >= 7 ? `当前技能与偏好形成较强匹配（${model.scores.FounderFit}/10）。` : `当前条件存在限制，Founder Fit 为 ${model.scores.FounderFit}/10。`;
  const opportunity = project.market.opportunities[0];
  const stageNote = label === "Alternative" ? "当你更看重它的优势、并能接受更高时间或运营投入时，重新把它作为第一选择。" : label === "Not Yet" ? "这不是永久排除；补齐受众、案例或持续交付能力后再评估。" : "若预算、每周时间或工作偏好明显变化，推荐顺序可能改变。";
  return <Card className={styles.recommendCard} title={MODEL_LABELS[model.type]} actions={<><Badge variant={label === "Best Fit" ? "success" : label === "Alternative" ? "info" : "warning"}>{label}</Badge><Tag>{model.overallScore}/10</Tag></>}>
    <ScoreGrid items={[{ label: "Overall Fit｜综合匹配", value: `${model.overallScore}/10` }, { label: "Founder Fit｜个人匹配", value: `${model.scores.FounderFit}/10` }, { label: "Speed to Test｜验证速度", value: `${model.scores.SpeedToTest}/10` }]} /><dl className={styles.facts}>
      <div className={styles.fact}><dt>Conclusion｜结论</dt><dd>{label === "Not Yet" ? "当前条件不足，先补齐前置条件。" : guidance.why}</dd></div><div className={styles.fact}><dt>Main Risk｜主要风险</dt><dd>{guidance.risk}</dd></div><div className={styles.fact}><dt>When to Reconsider｜何时重新评估</dt><dd>{stageNote}</dd></div>
    </dl><ExpandableDetails title="Evidence, fit & trade-offs｜依据与取舍"><dl className={styles.facts}><div className={styles.fact}><dt>Evidence｜依据</dt><dd>{opportunity ? `${opportunity.title}：${opportunity.description}` : guidance.marketSupport}</dd></div><div className={styles.fact}><dt>Founder Fit｜个人匹配度</dt><dd>{founderNote}</dd></div><div className={styles.fact}><dt>Trade-off｜主要取舍</dt><dd>{guidance.tradeOff}</dd></div><div className={styles.fact}><dt>Failure Condition｜失败条件</dt><dd>{guidance.couldGoWrong}</dd></div><div className={styles.fact}><dt>Next Test｜下一步验证</dt><dd>{guidance.lowCostTest}</dd></div><div className={styles.fact}><dt>Confidence｜可信度</dt><dd>Medium｜中等：基于本地数据与方向性评分，仍需真实付费行为验证。</dd></div></dl></ExpandableDetails>
  </Card>;
}

export function PathWorkspace() {
  const [project, setProject] = useState<Project | null>(null);
  const [settings, setSettings] = useState<PathSettings>(DEFAULT_PATH_SETTINGS);
  const [ready, setReady] = useState(false);
  const [exploreReady, setExploreReady] = useState(false);
  const [savedOpportunityCount, setSavedOpportunityCount] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const homeProject = readHomeProject();
      setProject(homeProject);
      setSettings(readPathSettings());
      setExploreReady(homeProject ? hasExploreData(homeProject) : false);
      setSavedOpportunityCount(readSavedOpportunityCount());
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const analysisProject = project ?? demoProject;
  const ranked = useMemo(() => rankBusinessModels(BUSINESS_MODELS, analysisProject, settings.weights), [analysisProject, settings.weights]);
  const recommendation = useMemo(() => getPathRecommendation(ranked), [ranked]);

  function updateSettings(next: PathSettings) { setSettings(next); savePathSettings(next); }
  function choosePreset(preset: Exclude<PathPreset, "custom">) { updateSettings({ ...settings, preset, weights: PRESET_WEIGHTS[preset], confirmed: false }); }
  function changeWeight(key: keyof PathWeights, value: number) { updateSettings({ ...settings, preset: "custom", weights: { ...settings.weights, [key]: value }, confirmed: false }); }
  function selectPath(type: BusinessModelType) { updateSettings({ ...settings, selectedPath: type, confirmed: false }); }
  function saveAlternative(type: BusinessModelType) { updateSettings({ ...settings, alternativePath: type, confirmed: false }); }
  function toggleNotYet(type: BusinessModelType) { const choices = settings.notYetChoices.includes(type) ? settings.notYetChoices.filter((item) => item !== type) : [...settings.notYetChoices, type]; updateSettings({ ...settings, notYetChoices: choices, confirmed: false }); }
  function toggleValidation(type: BusinessModelType) { updateSettings({ ...settings, validationStatus: { ...settings.validationStatus, [type]: !settings.validationStatus[type] } }); }
  function confirmSelection() {
    if (!project || !settings.selectedPath) return;
    const selected = ranked.find((model) => model.type === settings.selectedPath);
    if (!selected) return;
    const path: BusinessModel = {
      type: selected.type,
      scores: selected.scores,
      recommendation: selected.recommendation,
      pricing: selected.pricing,
      validationQuestions: selected.validationQuestions,
    };
    setProject(confirmProjectPath(project, path));
    updateSettings({ ...settings, confirmed: true });
  }

  if (!ready) return null;
  if (!project) return <PageContainer className={styles.workspace}><EditorialCanvas /><EmptyState title="请先完成 Home" description="Path 需要读取你的 Business Idea、Founder Profile、Budget、Weekly Hours、Goals 和 Preferences，才能进行适配比较。" primaryAction={<Link className={styles.linkButton} href="/">Back to Home</Link>} /></PageContainer>;

  const recommendedTypes = [recommendation.bestFit, recommendation.alternative, ...recommendation.notYet];
  const columns: ComparisonColumn[] = [{ key: "dimension", title: "Scoring Dimension" }, ...ranked.map((model) => ({ key: model.type, title: <span className={styles.modelHeader}>{MODEL_LABELS[model.type]}{model.type === recommendation.bestFit.type ? <Badge variant="success">Recommended</Badge> : null}</span>, align: "center" as const }))];
  const overallRow: ComparisonRow = { id: "overall", cells: { dimension: "Overall Score", ...Object.fromEntries(ranked.map((model) => [model.type, <strong key={model.type}>{model.overallScore}/10</strong>])) } };
  const rows: ComparisonRow[] = [overallRow, ...SCORE_DIMENSIONS.map((dimension) => ({ id: dimension, cells: { dimension: SHORT_LABELS[dimension], ...Object.fromEntries(ranked.map((model) => [model.type, <span className={styles.scoreCell} key={`${model.type}-${dimension}`}><ScoreBar label={SHORT_LABELS[dimension]} value={model.scores[dimension]} /></span>])) } }))];
  const selectedModel = settings.selectedPath ? ranked.find((model) => model.type === settings.selectedPath) ?? null : null;
  const selectedGuidance = selectedModel ? MODEL_GUIDANCE[selectedModel.type] : null;
  const completedValidations = Object.values(settings.validationStatus).filter(Boolean).length;

  return <PageContainer className={styles.workspace}><EditorialCanvas />
    <header className={styles.header}><span className={styles.eyebrow}>Path · Business Model Decision</span><h1 className={styles.title}>{MODEL_LABELS[recommendation.bestFit.type]}</h1><p className={styles.lead}>当前最适合用有限预算和时间快速验证的商业模式。</p><ProgressIndicator current={settings.confirmed ? 6 : settings.selectedPath ? 5 : 4} total={6} label="Path progress" /></header>

    <InsightSummary label="Best Fit｜最佳匹配" finding={MODEL_LABELS[recommendation.bestFit.type]} status={<Badge variant="success">Recommended｜推荐 · {recommendation.bestFit.overallScore}/10</Badge>}><dl className={styles.heroFacts}><div><dt>Why It Wins｜胜出原因</dt><dd>{MODEL_GUIDANCE[recommendation.bestFit.type].why}</dd></div><div><dt>Compared With｜与第二名相比</dt><dd>比 {MODEL_LABELS[recommendation.alternative.type]} 更符合当前低预算、有限工时与快速验证优先级。</dd></div><div><dt>Budget & Time Fit｜预算与时间</dt><dd>以 {project.founder.currency} {project.founder.budget.toLocaleString()}、每周 {project.founder.weeklyHours} 小时即可启动最小测试。</dd></div><div><dt>Trade-off｜主要取舍</dt><dd>{MODEL_GUIDANCE[recommendation.bestFit.type].tradeOff}</dd></div><div><dt>First Test｜首次验证</dt><dd>{MODEL_GUIDANCE[recommendation.bestFit.type].lowCostTest}</dd></div><div><dt>Confidence｜可信度</dt><dd><Badge>Medium｜中等</Badge></dd></div></dl><p className={styles.changeCondition}>如果预算、每周时间或偏好发生明显变化，推荐结果可能改变。</p></InsightSummary>

    <Section><SectionHeader title="Overview" description="当前推荐基于 Home 保存的 Founder Profile、实际资源、目标与工作偏好，以及 Explore 中保存的市场机会。" />
      {!exploreReady ? <InfoBox title="Explore 数据尚未完成" variant="warning">你仍可以查看 Demo Comparison。请先完成至少一项 Save、Question 或 Dismiss，再确认商业路径。 <Link href="/explore"><strong>Go to Explore</strong></Link></InfoBox> : null}
      <div className={styles.metricGrid}><MetricCard className={styles.metricCompact} title="Current Business Idea" value={project.businessIdea.summary} description={project.businessIdea.category} /><MetricCard title="Budget" value={`${project.founder.currency} ${project.founder.budget.toLocaleString()}`} /><MetricCard title="Weekly Hours" value={`${project.founder.weeklyHours}h`} /><MetricCard className={styles.metricCompact} title="Primary Goal" value={project.goals.primary} /></div>
      <div className={styles.summary}><Card title="Saved Opportunities" description={`Explore 用户状态中已保存 ${savedOpportunityCount} 项`}><ul className={styles.plainList}>{project.market.opportunities.length ? project.market.opportunities.map((item) => <li key={item.title}>{item.title}</li>) : demoProject.market.opportunities.map((item) => <li key={item.title}>{item.title}（Demo）</li>)}</ul></Card><MetricCard title="Current Preset" value={PRESET_LABELS[settings.preset]} description="权重变化会实时更新比较与推荐。" /></div>
    </Section>

    <Section><SectionHeader title="Priorities" description="选择一个起点，或按当前阶段手动调整各项权重。" actions={<Button variant="ghost" onClick={() => choosePreset("lean-start")}>Restore Defaults</Button>} />
      <InfoBox>权重代表你当前更重视什么，不代表市场事实。</InfoBox>
      <RadioGroup name="path-preset" label="Weight Preset" value={settings.preset} options={[{ value: "lean-start", label: "Lean Start", description: "优先低成本、有限时间和快速验证。" }, { value: "balanced-growth", label: "Balanced Growth", description: "在收入、增长与生活方式之间保持平衡。" }, { value: "scale-first", label: "Scale First", description: "更重视收入潜力与可扩展性。" }]} onValueChange={(value) => choosePreset(value as Exclude<PathPreset, "custom">)} />
      <div className={styles.weightGrid}>{(Object.keys(WEIGHT_LABELS) as (keyof PathWeights)[]).map((key) => <label className={styles.rangeCard} key={key}><span className={styles.rangeHeader}><span>{WEIGHT_LABELS[key]}</span><strong>{settings.weights[key]}/10</strong></span><input aria-label={WEIGHT_LABELS[key]} className={styles.range} min={0} max={10} step={1} type="range" value={settings.weights[key]} onChange={(event) => changeWeight(key, Number(event.currentTarget.value))} /></label>)}</div>
    </Section>

    <Section><SectionHeader title="Compare" description="先看七种模式的决策摘要；完整评分表默认折叠。评分只用于方向性排序，不是预测。" />
      <div className={styles.modelList}>{ranked.map((model, index) => <div className={styles.modelRow} key={model.type}><span className={styles.rank}>0{index + 1}</span><strong>{MODEL_LABELS[model.type]}</strong><span>Overall Fit｜综合匹配 {model.overallScore}/10</span><span>Cost｜成本 {10 - model.scores.StartupCost}/10 轻</span><span>Time｜时间 {10 - model.scores.TimeRequired}/10 轻</span><span>Scalability｜可规模化 {model.scores.Scalability}/10</span><span>Founder Fit｜个人匹配 {model.scores.FounderFit}/10</span><span>Speed to Test｜验证速度 {model.scores.SpeedToTest}/10</span><span>Risk｜风险 {10 - model.scores.Risk}/10 低</span></div>)}</div>
      <ExpandableDetails title="Full Comparison｜完整评分表"><div className={styles.compareWrap}><ComparisonTable title="Business Model Comparison" columns={columns} rows={rows} highlightColumn={recommendation.bestFit.type} /></div></ExpandableDetails>
      <div className={styles.detailsGrid}>{ranked.map((model) => <details className={styles.details} key={model.type}><summary>{MODEL_LABELS[model.type]} · {model.overallScore}/10</summary><div className={styles.scoreList}>{SCORE_DIMENSIONS.map((dimension) => <div key={dimension}><ScoreBar label={SHORT_LABELS[dimension]} value={model.scores[dimension]} /><p className={styles.muted}>{SCORE_EXPLANATIONS[dimension]}</p></div>)}</div></details>)}</div>
    </Section>

    <Section><SectionHeader title="Recommendation" description="推荐是基于当前输入的判断辅助，不是替你做决定。请同时查看支持理由、限制与失败条件。" />
      <div className={styles.recommendGrid}><RecommendationCard label="Best Fit" model={recommendation.bestFit} project={project} /><RecommendationCard label="Alternative" model={recommendation.alternative} project={project} />{recommendation.notYet.map((model) => <RecommendationCard label="Not Yet" model={model} project={project} key={model.type} />)}</div>
    </Section>

    <Section><SectionHeader title="Validation" description="这里只定义选择路径前需要验证的关键不确定性，不生成完整 Launch Plan。" />
      <div className={styles.validationGrid}>{recommendedTypes.map((model) => { const guidance = MODEL_GUIDANCE[model.type]; return <Card key={model.type} title={MODEL_LABELS[model.type]} actions={<Badge variant={settings.validationStatus[model.type] ? "success" : "neutral"}>{settings.validationStatus[model.type] ? "Reviewed" : "Needs Review"}</Badge>}><dl className={styles.facts}><div className={styles.fact}><dt>Low-Cost Test｜低成本测试</dt><dd>{guidance.lowCostTest}</dd></div><div className={styles.fact}><dt>Success Signal｜成功信号</dt><dd>{guidance.successSignal}</dd></div><div className={styles.fact}><dt>Failure Signal｜失败信号</dt><dd>{guidance.failureSignal}</dd></div><div className={styles.fact}><dt>Estimated Time｜预计验证时间</dt><dd>{guidance.timeToTest}</dd></div></dl><ExpandableDetails title="Assumptions, questions & methodology｜详细方法"><dl className={styles.facts}><div className={styles.fact}><dt>Assumptions｜假设</dt><dd>{guidance.assumptions.join("；")}</dd></div><div className={styles.fact}><dt>Validation Questions｜验证问题</dt><dd>{model.validationQuestions.join("；")}</dd></div><div className={styles.fact}><dt>Methodology｜方法</dt><dd>先观察真实承诺与付费行为，再决定是否增加投入。</dd></div></dl></ExpandableDetails><div className={styles.validationActions}><Button variant="secondary" onClick={() => toggleValidation(model.type)}>{settings.validationStatus[model.type] ? "Needs Review" : "Reviewed"}</Button></div></Card>; })}</div>
      <ProgressIndicator current={completedValidations} total={7} label="Validation review" />
    </Section>

    <Section><SectionHeader title="Decision" description="先选择主路径，也可以保存替代方案或标记暂不考虑。只有主动确认后，Path 才会写入 Project 并开放 Brand。" />
      <div className={styles.decisionGrid}>{ranked.map((model) => <div className={`${styles.decisionOption} ${settings.selectedPath === model.type ? styles.decisionOptionSelected : ""}`} key={model.type}><strong>{MODEL_LABELS[model.type]}</strong><Tag>{model.overallScore}/10</Tag><Button variant={settings.selectedPath === model.type ? "primary" : "secondary"} onClick={() => selectPath(model.type)}>Select Path</Button><Button variant="ghost" onClick={() => saveAlternative(model.type)}>{settings.alternativePath === model.type ? "Alternative Saved" : "Save as Alternative"}</Button><Button variant="ghost" onClick={() => toggleNotYet(model.type)}>{settings.notYetChoices.includes(model.type) ? "Remove Not Yet" : "Not Now"}</Button></div>)}</div>
      {selectedModel && selectedGuidance ? <Card title="Confirm Selection" actions={<Badge variant={settings.confirmed ? "success" : "warning"}>{settings.confirmed ? "Selected" : "Needs Confirmation"}</Badge>}><dl className={styles.decisionSummary}><div className={styles.fact}><dt>Selected Path</dt><dd>{MODEL_LABELS[selectedModel.type]}</dd></div><div className={styles.fact}><dt>Why Selected</dt><dd>{selectedGuidance.why}</dd></div><div className={styles.fact}><dt>Main Risk</dt><dd>{selectedGuidance.risk}</dd></div><div className={styles.fact}><dt>Next Validation Step</dt><dd>{selectedGuidance.lowCostTest}</dd></div></dl><div className={styles.buttonRow}><Button disabled={settings.confirmed || !exploreReady} onClick={confirmSelection}>{settings.confirmed ? "Path Confirmed" : "Confirm Path"}</Button>{settings.confirmed ? <Link className={`${styles.linkButton} ${styles.primaryLink}`} href="/brand">Continue to Brand</Link> : null}</div></Card> : <InfoBox title="尚未选择 Path" variant="warning">请选择一个模式作为当前主路径。系统不会自动确认推荐结果。</InfoBox>}
    </Section>
  </PageContainer>;
}
