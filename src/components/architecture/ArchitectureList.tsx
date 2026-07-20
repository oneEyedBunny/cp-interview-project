import { ideas } from "../../data/ideas";
import type { Idea, Phase2Architecture } from "../../types/idea";
import { ArchitectureCard } from "./ArchitectureCard";
import styles from "./ArchitectureList.module.css";

function hasArchitecture(idea: Idea): idea is Idea & { phase2: Phase2Architecture } {
  return idea.phase2 !== undefined;
}

export function ArchitectureList() {
  const withArchitecture = ideas.filter(hasArchitecture);

  if (withArchitecture.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Solution architectures coming soon.</p>
        <p className={styles.note}>
          Two of the five Phase 1 ideas will get a full architecture deep-dive here — data
          sources, orchestration, human-in-the-loop checkpoints, and downstream systems.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {withArchitecture.map((idea) => (
        <ArchitectureCard key={idea.id} idea={idea} />
      ))}
    </div>
  );
}
