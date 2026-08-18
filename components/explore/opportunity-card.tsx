import type { Project } from "@/types/project";
import { Badge, Card, ScoreBar, Tag } from "@/components/ui";
import { calculateFounderFit } from "@/features/explore/founder-fit";
import type { ExploreReaction } from "@/features/explore/explore-storage";
import { InsightActions } from "./insight-actions";
import styles from "@/features/explore/explore.module.css";
import { ExpandableDetails } from "@/components/visual-synthesis";

const statusVariant = { "Strong Signal": "success", "Worth Testing": "info", Watch: "warning", "Weak Fit": "danger" } as const;

export function OpportunityCard({ opportunity, project, reaction, onReaction }: {
  opportunity: {
    readonly id: string; readonly title: string; readonly status: keyof typeof statusVariant; readonly targetCustomer: string;
    readonly unmetNeed: string; readonly evidence: string; readonly competitiveGap: string; readonly implication: string; readonly risk: string;
    readonly confidence: string; readonly counterpoint: string; readonly validation: string;
    readonly scores: { readonly need: number; readonly differentiation: number; readonly founderFit: number; readonly testability: number; readonly risk: number };
    readonly fit: { readonly skills: number; readonly time: number; readonly budget: number; readonly preferences: readonly string[] };
  };
  project: Project;
  reaction?: ExploreReaction;
  onReaction: (value: ExploreReaction) => void;
}) {
  const fit = calculateFounderFit(project, opportunity.fit);
  return (
    <Card
      actions={<Badge variant={statusVariant[opportunity.status]}>{opportunity.status}</Badge>}
      description={opportunity.unmetNeed}
      title={opportunity.title}
      footer={<InsightActions value={reaction} onChange={onReaction} />}
    >
      <div className={styles.opportunityGrid}>
        <div><dl className={styles.analysisList}><div><dt>Customer Need｜用户需求</dt><dd>{opportunity.unmetNeed}</dd></div><div><dt>Competitive Gap｜竞争空白</dt><dd>{opportunity.competitiveGap}</dd></div><div><dt>Main Risk｜主要风险</dt><dd>{opportunity.risk}</dd></div><div><dt>Next Test｜下一步验证</dt><dd>{opportunity.validation}</dd></div></dl><ExpandableDetails title="Evidence, Counterpoint & Assumptions"><dl className={styles.analysisList}><div><dt>Evidence｜依据</dt><dd>{opportunity.evidence}</dd></div><div><dt>Why｜为什么</dt><dd>{opportunity.implication}</dd></div><div><dt>Counterpoint｜反面证据</dt><dd>{opportunity.counterpoint}</dd></div><div><dt>Confidence｜可信度</dt><dd><Tag>{opportunity.confidence}</Tag></dd></div></dl></ExpandableDetails></div>
        <div className={styles.fitPanel}>
          <div>
            <span className={styles.eyebrow}>Founder Fit｜个人匹配度</span>
            <p>根据 Home 中的技能、每周时间、预算与偏好计算，仅用于解释适配度，不代表最终路径选择。</p>
          </div>
          <ScoreBar label={`Skills · ${project.founder.skills.join(", ")}`} value={fit.skills} />
          <ScoreBar label={`Weekly Hours · ${project.founder.weeklyHours}h`} value={fit.weeklyHours} />
          <ScoreBar label={`Budget · ${project.founder.currency} ${project.founder.budget.toLocaleString()}`} value={fit.budget} />
          <ScoreBar label="Preferences" value={fit.preferences} />
          <ExpandableDetails title="Ranking scores｜排序评分"><div className={styles.scoreStack}><ScoreBar label="Need Strength｜需求强度" value={opportunity.scores.need} /><ScoreBar label="Differentiation｜差异化" value={opportunity.scores.differentiation} /><ScoreBar label="Testability｜可验证性" value={opportunity.scores.testability} /><ScoreBar label="Risk｜风险（越低越好）" value={opportunity.scores.risk} /></div></ExpandableDetails>
        </div>
      </div>
    </Card>
  );
}
