import { effortCriteria, riskCriteria } from "../../data/criteria";
import { impactCalcRows } from "../../data/impactCalc";
import { ImpactCalcTable } from "./ImpactCalcTable";
import { RatingTable } from "./RatingTable";
import styles from "./EvaluationMetricsTab.module.css";

export function EvaluationMetricsTab() {
  return (
    <div className={styles.wrap}>
      <div className={styles.pair}>
        <RatingTable title="Effort Rating" rows={effortCriteria} />
        <RatingTable title="Risk Rating" rows={riskCriteria} />
      </div>
      <ImpactCalcTable rows={impactCalcRows} />
    </div>
  );
}
