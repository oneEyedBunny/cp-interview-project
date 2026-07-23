import { ideas } from "../../data/ideas";
import { n8nContent } from "../../data/n8n";
import styles from "./N8nShowcase.module.css";

const linkedIdea = ideas.find((idea) => idea.id === 5)!;

export function N8nShowcase() {
  const { screenshotSrc, jsonHref } = n8nContent;

  return (
    <div className={styles.wrap}>
      <h3 className={styles.header}>
        <span className={styles.rank}>#{linkedIdea.rank}</span>
        {linkedIdea.title}
      </h3>
      {screenshotSrc ? (
        <img className={styles.screenshot} src={screenshotSrc} alt="n8n workflow screenshot" />
      ) : (
        <p className={styles.placeholder}>Screenshot coming soon.</p>
      )}
      {jsonHref ? (
        <a className={styles.link} href={jsonHref} download="cap-expense-workflow.json">
          Download n8n Workflow (JSON)
        </a>
      ) : (
        <p className={styles.placeholder}>Download link coming soon.</p>
      )}
    </div>
  );
}
