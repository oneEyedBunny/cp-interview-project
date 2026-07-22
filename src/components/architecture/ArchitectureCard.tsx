import { useState } from "react";
import { Expander } from "../common/Expander";
import type { Idea, Phase2Architecture } from "../../types/idea";
import { DiagramImage } from "./DiagramImage";
import styles from "./ArchitectureCard.module.css";

interface ArchitectureCardProps {
  idea: Idea & { phase2: Phase2Architecture };
}

export function ArchitectureCard({ idea }: ArchitectureCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { phase2 } = idea;
  const panelId = `phase2-details-${idea.id}`;

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((v) => !v)}
      >
        <span className={styles.rank}>#{idea.rank}</span>
        <span className={styles.title}>{idea.title}</span>
        <span className={styles.chevron} aria-hidden="true">
          {expanded ? "▼" : "▶"}
        </span>
      </button>
      <Expander in={expanded}>
        <div id={panelId} className={styles.details}>
          <DiagramImage src={phase2.diagramSrc} alt={`${idea.title} architecture diagram`} />
          <dl className={styles.calls}>
            <div>
              <dt>LLM Tier</dt>
              <dd>{phase2.llmTier}</dd>
            </div>
            <div>
              <dt>Orchestration</dt>
              <dd>{phase2.orchestrationApproach}</dd>
            </div>
            <div>
              <dt>Human Review</dt>
              <dd>{phase2.humanReview}</dd>
            </div>
            <div>
              <dt>Success Metric</dt>
              <dd>{phase2.successMetric}</dd>
            </div>
          </dl>
          <div className={styles.assumptions}>
            <h4>Assumptions &amp; Gaps</h4>
            <ul>
              {phase2.assumptions.map((assumption) => (
                <li key={assumption}>{assumption}</li>
              ))}
            </ul>
          </div>
        </div>
      </Expander>
    </article>
  );
}
