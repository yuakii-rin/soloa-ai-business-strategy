import type { ReactNode } from "react";

export type CommonProps = {
  className?: string;
};

export type LabelledFieldProps = {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
};

export type ActionContent = ReactNode;

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
