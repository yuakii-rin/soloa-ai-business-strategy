import type { InputHTMLAttributes } from "react";
import { cx, type LabelledFieldProps } from "./shared";
import styles from "@/styles/ui.module.css";

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  LabelledFieldProps;

export function Input({
  label,
  helperText,
  error,
  required,
  className,
  id,
  ...props
}: InputProps) {
  const descriptionId = id ? `${id}-description` : undefined;

  return (
    <label className={styles.field} htmlFor={id}>
      {label ? (
        <span className={styles.fieldLabel}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </span>
      ) : null}
      <input
        className={cx(styles.control, error && styles.controlError, className)}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={helperText || error ? descriptionId : undefined}
        {...props}
      />
      {helperText || error ? (
        <span
          className={cx(styles.fieldMessage, error && styles.errorText)}
          id={descriptionId}
        >
          {error ?? helperText}
        </span>
      ) : null}
    </label>
  );
}
