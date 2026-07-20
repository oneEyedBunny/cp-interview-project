import { n8nContent } from "../../data/n8n";
import styles from "./N8nShowcase.module.css";

export function N8nShowcase() {
  const { screenshotSrc, jsonHref, summary } = n8nContent;

  if (!screenshotSrc && !jsonHref) {
    return (
      <div className={styles.empty}>
        <p>The n8n mock flow hasn't been built yet.</p>
        <p className={styles.note}>
          Once it's live, this tab will show a screenshot of the workflow plus a link to
          download the JSON export.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      {summary && <p className={styles.summary}>{summary}</p>}
      {screenshotSrc && (
        <img className={styles.screenshot} src={screenshotSrc} alt="n8n workflow screenshot" />
      )}
      {jsonHref && (
        <a className={styles.link} href={jsonHref} download>
          Download workflow JSON
        </a>
      )}
    </div>
  );
}
