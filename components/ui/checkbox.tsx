import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  description?: string;
};

export function Checkbox({ label, description, className, id, ...props }: CheckboxProps) {
  return (
    <label className={cx(styles.choice, className)} htmlFor={id}>
      <input className={styles.checkbox} id={id} type="checkbox" {...props} />
      <span>
        <span className={styles.choiceLabel}>{label}</span>
        {description ? <span className={styles.choiceDescription}>{description}</span> : null}
      </span>
    </label>
  );
}
