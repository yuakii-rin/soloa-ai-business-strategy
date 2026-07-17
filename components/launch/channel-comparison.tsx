import { Badge, Card, Tag } from "@/components/ui";
import type { ChannelComparison as ChannelComparisonItem } from "@/features/launch/launch-types";
import styles from "@/features/launch/launch.module.css";

export function ChannelComparison({ items, selected }: { items: ChannelComparisonItem[]; selected: string[] }) {
  return (
    <div className={styles.channelGrid} aria-label="Channel comparison">
      {items.map((item) => {
        const active = selected.includes(item.name);
        return (
          <Card key={item.name} title={item.name} actions={active ? <Badge variant="success">Selected</Badge> : <Badge>Compare</Badge>}>
            <p>{item.fit}</p>
            <div className={styles.tags}><Tag>Cost: {item.cost}</Tag><Tag>Time: {item.time}</Tag></div>
            <p className={styles.muted}><strong>Main Risk</strong> {item.risk}</p>
          </Card>
        );
      })}
    </div>
  );
}
