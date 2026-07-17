import type { BrandColor } from "@/features/brand/brand-types";
import styles from "@/features/brand/brand.module.css";

export function ColorPalette({ colors }: { colors: BrandColor[] }) {
  return <div className={styles.palette}>{colors.map((color) => <div className={styles.swatch} key={color.hex}>
    <div className={styles.swatchColor} style={{ backgroundColor: color.hex }} />
    <div><strong>{color.name}</strong><code>{color.hex}</code><p>{color.usage}</p></div>
  </div>)}</div>;
}
