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
          <p className={styles.summary}>{phase2.summary}</p>
          <DiagramImage src={phase2.diagramSrc} alt={`${idea.title} architecture diagram`} />
          {phase2.sections.map((section) => (
            <div key={section.heading} className={styles.section}>
              <h4 className={styles.sectionHeading}>{section.heading}</h4>
              <ul className={styles.sectionList}>
                {section.items.map((item, i) => (
                  <li key={i} className={styles.sectionItemText}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Expander>
    </article>
  );
}
