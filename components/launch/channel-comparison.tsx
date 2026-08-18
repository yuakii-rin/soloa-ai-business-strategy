import { Badge } from "@/components/ui";
import type { ChannelComparison as ChannelComparisonItem } from "@/features/launch/launch-types";
import styles from "@/features/launch/launch.module.css";

export function ChannelComparison({ items, selected }: { items: ChannelComparisonItem[]; selected: string[] }) {
  return (
    <div className={styles.channelTableWrap}><table className={styles.channelTable} aria-label="Channel comparison">
      <thead><tr><th>Channel</th><th>Why It Fits</th><th>Setup Cost</th><th>Time</th><th>Main Risk</th><th>Not Yet Reason</th></tr></thead><tbody>
      {items.map((item) => {
        const active = selected.includes(item.name);
        return (
          <tr key={item.name} className={active ? styles.selectedChannel : undefined}><th scope="row"><span>{item.name}</span>{active ? <Badge variant="success">Selected</Badge> : null}</th><td>{item.fit}</td><td>{item.cost}</td><td>{item.time}</td><td>{item.risk}</td><td>{item.notYetReason}</td></tr>
        );
      })}
      </tbody></table></div>
  );
}
