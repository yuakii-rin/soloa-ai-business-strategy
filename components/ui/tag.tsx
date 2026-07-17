import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

export function Tag({ children, className, ...props }: TagProps) {
  return (
    <span className={cx(styles.tag, className)} {...props}>
      {children}
    </span>
  );
}
