import { useState } from "react";
import { Expander } from "../common/Expander";
import { useTabsContext } from "../../context/TabsContext";
import type { Idea } from "../../types/idea";
import { IdeaExpander } from "./IdeaExpander";
import { RiskEffortBadge } from "./RiskEffortBadge";
import styles from "./IdeaCard.module.css";

interface IdeaCardProps {
  idea: Idea;
}

export function IdeaCard({ idea }: IdeaCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { setActiveTab } = useTabsContext();
  const panelId = `idea-details-${idea.id}`;

  return (
    <article className={styles.card}>
      <div className={styles.summary}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((v) => !v)}
        >
          <span className={styles.rank}>#{idea.rank}</span>
          <span className={styles.titleBlock}>
            <span className={styles.title}>{idea.title}</span>
            <span className={styles.function}>{idea.function}</span>
          </span>
          <span className={styles.chevron} aria-hidden="true">
            {expanded ? "▼" : "▶"}
          </span>
        </button>
        <span className={styles.badges}>
          <RiskEffortBadge
            label="Effort"
            value={idea.effort}
            onClick={() => setActiveTab("evaluation-metrics")}
          />
          <RiskEffortBadge
            label="Risk"
            value={idea.risk}
            onClick={() => setActiveTab("evaluation-metrics")}
          />
        </span>
      </div>
      <Expander in={expanded}>
        <IdeaExpander idea={idea} panelId={panelId} />
      </Expander>
    </article>
  );
}
