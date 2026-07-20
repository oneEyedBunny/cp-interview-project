import { ideas } from "../../data/ideas";
import { IdeaCard } from "./IdeaCard";
import styles from "./IdeaList.module.css";

export function IdeaList() {
  const sorted = [...ideas].sort((a, b) => a.rank - b.rank);

  return (
    <div className={styles.list}>
      {sorted.map((idea) => (
        <IdeaCard key={idea.id} idea={idea} />
      ))}
    </div>
  );
}
