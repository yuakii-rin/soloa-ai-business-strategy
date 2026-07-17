import type { TextareaHTMLAttributes } from "react";
import { cx, type LabelledFieldProps } from "./shared";
import styles from "@/styles/ui.module.css";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  LabelledFieldProps;

export function Textarea({
  label,
  helperText,
  error,
  required,
  className,
  id,
  ...props
}: TextareaProps) {
  const descriptionId = id ? `${id}-description` : undefined;

  return (
    <label className={styles.field} htmlFor={id}>
      {label ? (
        <span className={styles.fieldLabel}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </span>
      ) : null}
      <textarea
        className={cx(
          styles.control,
          styles.textarea,
          error && styles.controlError,
          className,
        )}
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
