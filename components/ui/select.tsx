import type { SelectHTMLAttributes } from "react";
import { cx, type LabelledFieldProps } from "./shared";
import styles from "@/styles/ui.module.css";

export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> &
  LabelledFieldProps & {
    options: readonly SelectOption[];
    placeholder?: string;
  };

export function Select({
  label,
  helperText,
  error,
  required,
  options,
  placeholder,
  className,
  id,
  ...props
}: SelectProps) {
  const descriptionId = id ? `${id}-description` : undefined;

  return (
    <label className={styles.field} htmlFor={id}>
      {label ? (
        <span className={styles.fieldLabel}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </span>
      ) : null}
      <select
        className={cx(styles.control, styles.select, error && styles.controlError, className)}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={helperText || error ? descriptionId : undefined}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option disabled={option.disabled} key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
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
