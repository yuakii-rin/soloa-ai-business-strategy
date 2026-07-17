import type { HTMLAttributes } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type DividerProps = HTMLAttributes<HTMLHRElement>;

export function Divider({ className, ...props }: DividerProps) {
  return <hr className={cx(styles.divider, className)} {...props} />;
}
