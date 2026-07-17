import { Textarea } from "@/components/ui";
import styles from "@/features/brand/brand.module.css";

export function StrategyField({ id, label, description, why, value, onChange }: {
  id: string; label: string; description: string; why: string; value: string; onChange: (value: string) => void;
}) {
  return <div>
    <Textarea id={id} label={label} helperText={description} value={value} onChange={(event) => onChange(event.currentTarget.value)} />
    <p className={styles.brandWhy}><strong>Why it matters</strong> · {why}</p>
  </div>;
}
