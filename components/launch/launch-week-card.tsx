import { Card, Checkbox, Input, Textarea } from "@/components/ui";
import { ExpandableDetails } from "@/components/visual-synthesis";
import type { LaunchWeek } from "@/features/launch/launch-types";
import styles from "@/features/launch/launch.module.css";

export function LaunchWeekCard({ week, onChange }: { week: LaunchWeek; onChange: (next: LaunchWeek) => void }) {
  const update = <K extends keyof LaunchWeek>(key: K, value: LaunchWeek[K]) => onChange({ ...week, [key]: value });
  return (
    <Card title={`${week.title} — ${week.phase}`} actions={<Checkbox id={`${week.id}-complete`} label="Complete" checked={week.completed} onChange={(event) => update("completed", event.currentTarget.checked)} />}>
      <div className={styles.weekSummary}>
        <Input label="Goal" value={week.goal} onChange={(event) => update("goal", event.currentTarget.value)} />
        <Textarea label="Top 3 Tasks" value={week.keyTasks} onChange={(event) => update("keyTasks", event.currentTarget.value)} />
        <Textarea label="Expected Output" value={week.expectedOutput} onChange={(event) => update("expectedOutput", event.currentTarget.value)} />
        <div className={styles.twoFields}>
          <Input label="Time Estimate" value={week.timeEstimate} onChange={(event) => update("timeEstimate", event.currentTarget.value)} />
          <Input label="Cost Estimate" value={week.costEstimate} onChange={(event) => update("costEstimate", event.currentTarget.value)} />
        </div>
      </div>
      <ExpandableDetails title="Dependency & notes｜依赖与说明"><Input label="Dependency" value={week.dependency} onChange={(event) => update("dependency", event.currentTarget.value)} /></ExpandableDetails>
    </Card>
  );
}
