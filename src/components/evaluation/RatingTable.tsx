import type { RatingCriteriaRow } from "../../types/idea";
import { RiskEffortBadge } from "../ideas/RiskEffortBadge";
import styles from "./RatingTable.module.css";

interface RatingTableProps {
  title: string;
  subtitle?: string;
  rows: RatingCriteriaRow[];
  columnLabels?: [string, string, string];
}

export function RatingTable({
  title,
  subtitle,
  rows,
  columnLabels = ["Rating", "Definition", "Detail"],
}: RatingTableProps) {
  const [ratingLabel, definitionLabel, detailLabel] = columnLabels;
  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {rows.length === 0 ? (
        <p className={styles.empty}>Criteria coming soon.</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{ratingLabel}</th>
                <th>{definitionLabel}</th>
                <th>{detailLabel}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.rating}>
                  <td>
                    <RiskEffortBadge value={row.rating} />
                  </td>
                  <td>{row.definition}</td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
