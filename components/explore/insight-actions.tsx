import { Button } from "@/components/ui";
import type { ExploreReaction } from "@/features/explore/explore-storage";
import styles from "@/features/explore/explore.module.css";

export function InsightActions({ value, onChange }: { value?: ExploreReaction; onChange: (value: ExploreReaction) => void }) {
  return (
    <div className={styles.insightActions} aria-label="Insight status">
      {(["save", "question", "dismiss"] as const).map((action) => (
        <Button
          aria-pressed={value === action}
          className={value === action ? styles.activeAction : undefined}
          key={action}
          onClick={() => onChange(action)}
          variant="ghost"
        >
          {action === "save" ? "Save" : action === "question" ? "Question" : "Dismiss"}
        </Button>
      ))}
    </div>
  );
}
