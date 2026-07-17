import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type CardProps = HTMLAttributes<HTMLElement> & {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
};

export function Card({
  title,
  description,
  actions,
  footer,
  children,
  className,
  ...props
}: CardProps) {
  return (
    <article className={cx(styles.card, className)} {...props}>
      {title || description || actions ? (
        <header className={styles.cardHeader}>
          <div>
            {title ? <h3 className={styles.cardTitle}>{title}</h3> : null}
            {description ? <p className={styles.cardDescription}>{description}</p> : null}
          </div>
          {actions ? <div className={styles.cardActions}>{actions}</div> : null}
        </header>
      ) : null}
      {children ? <div className={styles.cardBody}>{children}</div> : null}
      {footer ? <footer className={styles.cardFooter}>{footer}</footer> : null}
    </article>
  );
}
