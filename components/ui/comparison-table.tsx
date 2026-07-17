import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./shared";
import styles from "@/styles/ui.module.css";

export type ComparisonColumn = {
  key: string;
  title: ReactNode;
  align?: "left" | "center" | "right";
};

export type ComparisonRow = {
  id: string;
  cells: Readonly<Record<string, ReactNode>>;
};

export type ComparisonTableProps = HTMLAttributes<HTMLDivElement> & {
  title: ReactNode;
  columns: readonly ComparisonColumn[];
  rows: readonly ComparisonRow[];
  highlightColumn?: string;
};

export function ComparisonTable({
  title,
  columns,
  rows,
  highlightColumn,
  className,
  ...props
}: ComparisonTableProps) {
  return (
    <div className={cx(styles.comparison, className)} {...props}>
      <h3 className={styles.comparisonTitle}>{title}</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                className={cx(
                  styles[`align${column.align ?? "left"}`],
                  column.key === highlightColumn && styles.highlightCell,
                )}
                key={column.key}
                scope="col"
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column, index) => (
                <td
                  className={cx(
                    styles[`align${column.align ?? "left"}`],
                    column.key === highlightColumn && styles.highlightCell,
                  )}
                  data-label={typeof column.title === "string" ? column.title : column.key}
                  key={column.key}
                >
                  {index === 0 ? <strong>{row.cells[column.key]}</strong> : row.cells[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
