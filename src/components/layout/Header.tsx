import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>CivicPlus — Embedded AI Engineer</p>
        <h1 className={styles.title}>AI Automation Opportunities for G&amp;A</h1>
        <p className={styles.subtitle}>
          Five ranked opportunities, two solution architectures, and a working n8n mock
          flow — walk through each phase using the tabs below.
        </p>
      </div>
    </header>
  );
}
