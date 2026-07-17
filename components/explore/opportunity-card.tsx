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
        <div><dl className={styles.analysisList}><div><dt>Target Customer</dt><dd>{opportunity.targetCustomer}</dd></div><div><dt>Competitive Gap</dt><dd>{opportunity.competitiveGap}</dd></div><div><dt>Next Test</dt><dd>{opportunity.validation}</dd></div></dl><ExpandableDetails title="Evidence, Risk & Counterpoint"><dl className={styles.analysisList}><div><dt>Supporting Evidence</dt><dd>{opportunity.evidence}</dd></div><div><dt>Implication</dt><dd>{opportunity.implication}</dd></div><div><dt>Risk</dt><dd>{opportunity.risk}</dd></div><div><dt>Counterpoint</dt><dd>{opportunity.counterpoint}</dd></div><div><dt>Confidence</dt><dd><Tag>{opportunity.confidence}</Tag></dd></div></dl></ExpandableDetails></div>
        <div className={styles.fitPanel}>
          <div>
            <span className={styles.eyebrow}>Founder Fit</span>
            <p>根据 Home 中的技能、每周时间、预算与偏好计算，仅用于解释适配度，不代表最终路径选择。</p>
          </div>
          <ScoreBar label={`Skills · ${project.founder.skills.join(", ")}`} value={fit.skills} />
          <ScoreBar label={`Weekly Hours · ${project.founder.weeklyHours}h`} value={fit.weeklyHours} />
          <ScoreBar label={`Budget · ${project.founder.currency} ${project.founder.budget.toLocaleString()}`} value={fit.budget} />
          <ScoreBar label="Preferences" value={fit.preferences} />
        </div>
      </div>
    </Card>
  );
}
