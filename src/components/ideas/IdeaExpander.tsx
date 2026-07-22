import type { Idea, RatingLevel } from "../../types/idea";
import { useTabsContext } from "../../context/TabsContext";
import { RiskEffortBadge } from "./RiskEffortBadge";
import styles from "./IdeaExpander.module.css";

interface IdeaExpanderProps {
  idea: Idea;
  panelId: string;
}

export function IdeaExpander({ idea, panelId }: IdeaExpanderProps) {
  const { goToImpactRow } = useTabsContext();

  return (
    <div className={styles.expander} id={panelId}>
      <Field label="The Process" value={idea.process} />
      <Field label="Where AI Fits" value={idea.whereAIFits} />
      <Field
        label="Impact Hypothesis"
        value={idea.impactHypothesis}
        stat={idea.impactStat}
        onCalcLinkClick={idea.impactHypothesis ? () => goToImpactRow(idea.id) : undefined}
      />
      <RatingField label="Effort" value={idea.effort} description={idea.effortDescription} />
      <RatingField label="Risk" value={idea.risk} description={idea.riskDescription} />
    </div>
  );
}

function Field({
  label,
  value,
  stat,
  onCalcLinkClick,
}: {
  label: string;
  value?: string | RatingLevel;
  stat?: string;
  onCalcLinkClick?: () => void;
}) {
  if (!value) {
    return (
      <div className={styles.field}>
        <h4 className={styles.fieldLabel}>{label}</h4>
        <p className={styles.placeholder}>Content coming soon.</p>
      </div>
    );
  }

  return (
    <div className={styles.field}>
      {stat ? (
        <div className={styles.fieldHeader}>
          <h4 className={styles.fieldLabel}>{label}</h4>
          <span className={styles.stat}>{stat}</span>
        </div>
      ) : (
        <h4 className={styles.fieldLabel}>{label}</h4>
      )}
      <div className={styles.paragraphs}>
        {value.split("\n\n").map((paragraph, i) => {
          const [, reusabilityBody] = paragraph.match(/^Reusability:(.*)$/s) ?? [];
          return (
            <p key={i} className={styles.fieldText}>
              {reusabilityBody !== undefined ? (
                <>
                  <em>Reusability:</em>
                  {reusabilityBody}
                </>
              ) : (
                paragraph
              )}
            </p>
          );
        })}
      </div>
      {onCalcLinkClick && (
        <button type="button" className={styles.calcLink} onClick={onCalcLinkClick}>
          Calculation Details
        </button>
      )}
    </div>
  );
}

function RatingField({ label, value, description }: { label: string; value?: RatingLevel; description?: string }) {
  return (
    <div className={styles.field}>
      <div className={styles.ratingHeader}>
        <h4 className={styles.fieldLabel}>{label}</h4>
        {value && <RiskEffortBadge value={value} />}
      </div>
      <p className={description ? styles.fieldText : styles.placeholder}>
        {description ?? "Content coming soon."}
      </p>
    </div>
  );
}
