import type { ImpactCalcRow } from "../../types/idea";
import styles from "./ImpactCalcTable.module.css";

interface ImpactCalcTableProps {
  rows: ImpactCalcRow[];
}

export function ImpactCalcTable({ rows }: ImpactCalcTableProps) {
  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Impact Hypothesis Calculation</h3>
      {rows.length === 0 ? (
        <p className={styles.empty}>Calculation data coming soon.</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Idea</th>
                <th>Primary Beneficiary</th>
                <th>Secondary Beneficiary</th>
                <th>Annual Frequency</th>
                <th>Current Hours</th>
                <th>Est. AI Hours</th>
                <th>Hours Saved</th>
                <th>Total Annual Hours Saved</th>
                <th>Dept Run Rate</th>
                <th>Cost Savings</th>
                <th>Strategic Value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.idea}>
                  <td>{row.idea}</td>
                  <td>{row.primaryBeneficiary}</td>
                  <td>{row.secondaryBeneficiary}</td>
                  <td>{row.annualFrequency}</td>
                  <td>{row.currentHours}</td>
                  <td>{row.estimatedAiHours}</td>
                  <td>{row.hoursSaved}</td>
                  <td>{row.totalAnnualHoursSaved}</td>
                  <td>{row.deptRunRate}</td>
                  <td>{row.costSavings}</td>
                  <td>{row.strategicValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
