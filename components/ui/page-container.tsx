import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type PageContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function PageContainer({ children, className, ...props }: PageContainerProps) {
  return (
    <div className={cx(styles.pageContainer, className)} {...props}>
      {children}
    </div>
  );
}
