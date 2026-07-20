import type { Idea, Phase2Architecture } from "../../types/idea";
import { MermaidDiagram } from "./MermaidDiagram";
import styles from "./ArchitectureCard.module.css";

interface ArchitectureCardProps {
  idea: Idea & { phase2: Phase2Architecture };
}

export function ArchitectureCard({ idea }: ArchitectureCardProps) {
  const { phase2 } = idea;

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{idea.title}</h3>
      <MermaidDiagram chart={phase2.mermaid} />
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
    </article>
  );
}
