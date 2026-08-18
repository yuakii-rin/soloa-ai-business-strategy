import { Textarea } from "@/components/ui";
import styles from "@/features/brand/brand.module.css";

export function StrategyField({ id, label, description, why, evidence, value, onChange }: {
  id: string; label: string; description: string; why: string; evidence: string; value: string; onChange: (value: string) => void;
}) {
  return <div>
    <Textarea id={id} label={label} helperText={description} value={value} onChange={(event) => onChange(event.currentTarget.value)} />
    <p className={styles.brandWhy}><strong>Why it matters</strong> · {why}</p>
    <p className={styles.brandWhy}><strong>Evidence Source</strong> · {evidence}</p>
  </div>;
}
