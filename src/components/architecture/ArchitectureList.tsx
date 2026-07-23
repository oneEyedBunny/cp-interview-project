import { ideas } from "../../data/ideas";
import type { Idea, Phase2Architecture } from "../../types/idea";
import { ArchitectureCard } from "./ArchitectureCard";
import styles from "./ArchitectureList.module.css";

function hasArchitecture(idea: Idea): idea is Idea & { phase2: Phase2Architecture } {
  return idea.phase2 !== undefined;
}

export function ArchitectureList() {
  const withArchitecture = ideas.filter(hasArchitecture);

  return (
    <div className={styles.list}>
      {withArchitecture.map((idea) => (
        <ArchitectureCard key={idea.id} idea={idea} />
      ))}
    </div>
  );
}
