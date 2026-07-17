import type { ChangeEvent, FieldsetHTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type RadioOption = {
  label: ReactNode;
  value: string;
  description?: string;
  disabled?: boolean;
};

export type RadioGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange"> & {
  name: string;
  label: ReactNode;
  description?: string;
  error?: string;
  options: readonly RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function RadioGroup({
  name,
  label,
  description,
  error,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  ...props
}: RadioGroupProps) {
  const descriptionId = `${name}-description`;
  const errorId = `${name}-error`;
  const describedBy = [description ? descriptionId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onValueChange?.(event.currentTarget.value);
  }

  return (
    <fieldset
      className={cx(styles.radioGroup, error && styles.radioGroupError, className)}
      disabled={disabled}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
      {...props}
    >
      <legend className={styles.fieldLabel}>{label}</legend>
      {description ? (
        <p className={styles.fieldMessage} id={descriptionId}>
          {description}
        </p>
      ) : null}
      <div className={styles.radioOptions}>
        {options.map((option, index) => {
          const optionId = `${name}-${index}`;
          const checkedProps = value === undefined
            ? { defaultChecked: defaultValue === option.value }
            : { checked: value === option.value };

          return (
            <label className={styles.choice} htmlFor={optionId} key={option.value}>
              <input
                {...checkedProps}
                className={styles.radio}
                disabled={option.disabled}
                id={optionId}
                name={name}
                onChange={handleChange}
                type="radio"
                value={option.value}
              />
              <span>
                <span className={styles.choiceLabel}>{option.label}</span>
                {option.description ? (
                  <span className={styles.choiceDescription}>{option.description}</span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p className={cx(styles.fieldMessage, styles.errorText)} id={errorId}>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
