import type { Idea } from "../../types/idea";
import { RiskEffortBadge } from "./RiskEffortBadge";
import styles from "./IdeaExpander.module.css";

interface IdeaExpanderProps {
  idea: Idea;
  panelId: string;
}

export function IdeaExpander({ idea, panelId }: IdeaExpanderProps) {
  return (
    <div className={styles.expander} id={panelId}>
      <Field label="The Process" value={idea.process} />
      <Field label="Where AI Fits" value={idea.whereAIFits} />
      <Field label="Impact Hypothesis" value={idea.impactHypothesis} />
      <div className={styles.field}>
        <h4 className={styles.fieldLabel}>Effort &amp; Risk</h4>
        <div className={styles.badgeRow}>
          <RiskEffortBadge label="Effort" value={idea.effort} />
          <RiskEffortBadge label="Risk" value={idea.risk} />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className={styles.field}>
      <h4 className={styles.fieldLabel}>{label}</h4>
      <p className={value ? styles.fieldText : styles.placeholder}>
        {value ?? "Content coming soon."}
      </p>
    </div>
  );
}
