import { effortCriteria, riskCriteria } from "../../data/criteria";
import { globalAssumptions, impactCalcRows } from "../../data/impactCalc";
import { ImpactCalcTable } from "./ImpactCalcTable";
import { RatingTable } from "./RatingTable";
import styles from "./EvaluationMetricsTab.module.css";

export function EvaluationMetricsTab() {
  return (
    <div className={styles.wrap}>
      <div className={styles.pair}>
        <RatingTable
          title="Technical Effort Rating"
          subtitle="I'm assuming these ideas would have been generated out of some discovery work, so we'd have enough information to write the majority of the user stories; there could still be data mapping efforts needed. Effort is technical only, not focused on the other teams' lift or on training and rollout to the teams."
          rows={effortCriteria}
          columnLabels={["Effort Rating", "Scope & Resource Definition", "Est. Timeline"]}
        />
        <RatingTable
          title="Risk Rating"
          subtitle="Ratings reflect the sensitivity of the data and the exposure created by an error; each opportunity's write-up describes the mitigations that manage that risk."
          rows={riskCriteria}
          columnLabels={["Rating", "Risk Triggers & Data Sensitivity", "Exposure & Mitigation"]}
        />
      </div>
      <ImpactCalcTable rows={impactCalcRows} globalAssumptions={globalAssumptions} />
    </div>
  );
}
