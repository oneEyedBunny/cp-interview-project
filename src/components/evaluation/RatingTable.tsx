import type { RatingCriteriaRow } from "../../types/idea";
import { RiskEffortBadge } from "../ideas/RiskEffortBadge";
import styles from "./RatingTable.module.css";

interface RatingTableProps {
  title: string;
  rows: RatingCriteriaRow[];
}

export function RatingTable({ title, rows }: RatingTableProps) {
  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>{title}</h3>
      {rows.length === 0 ? (
        <p className={styles.empty}>Criteria coming soon.</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Rating</th>
                <th>Definition</th>
                <th>Detail</th>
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
