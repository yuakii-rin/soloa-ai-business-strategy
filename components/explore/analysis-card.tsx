import { Badge, Card } from "@/components/ui";
import { InsightActions } from "./insight-actions";
import type { ExploreReaction } from "@/features/explore/explore-storage";
import styles from "@/features/explore/explore.module.css";
import { ExpandableDetails } from "@/components/visual-synthesis";

const badgeVariants = { Fact: "success", Interpretation: "info", Assumption: "warning" } as const;

export function AnalysisCard({ insight, reaction, onReaction }: {
  insight: { readonly id: string; readonly title: string; readonly kind: keyof typeof badgeVariants; readonly finding: string; readonly evidence: string; readonly implication: string; readonly counterpoint: string; readonly confidence: string };
  reaction?: ExploreReaction;
  onReaction: (value: ExploreReaction) => void;
}) {
  return (
    <Card
      actions={<Badge variant={badgeVariants[insight.kind]}>{insight.kind}</Badge>}
      title={insight.title}
      footer={<InsightActions value={reaction} onChange={onReaction} />}
    >
      <p className={styles.keyFinding}>{insight.finding}</p>
      <div className={styles.implication}><span>Next implication</span><p>{insight.implication}</p></div>
      <ExpandableDetails title="Evidence, Counterpoint & Confidence"><dl className={styles.analysisList}><div><dt>Evidence</dt><dd>{insight.evidence}</dd></div><div><dt>Counterpoint</dt><dd>{insight.counterpoint}</dd></div><div><dt>Confidence</dt><dd><Badge>{insight.confidence}</Badge></dd></div></dl></ExpandableDetails>
    </Card>
  );
}
