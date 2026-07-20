import { useTabsContext } from "../../context/TabsContext";
import { TAB_IDS, TAB_LABELS } from "../../types/tabs";
import styles from "./TabNav.module.css";

export function TabNav() {
  const { activeTab, setActiveTab } = useTabsContext();

  return (
    <nav className={styles.nav} role="tablist" aria-label="Take-home phases">
      <div className={styles.inner}>
        {TAB_IDS.map((id) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              className={isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab}
              onClick={() => setActiveTab(id)}
            >
              {TAB_LABELS[id]}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
