import type { ReactNode } from "react";
import { useTabsContext } from "../../context/TabsContext";
import type { TabId } from "../../types/tabs";
import styles from "./TabPanel.module.css";

interface TabPanelProps {
  id: TabId;
  children: ReactNode;
}

export function TabPanel({ id, children }: TabPanelProps) {
  const { activeTab } = useTabsContext();
  const isActive = activeTab === id;

  return (
    <section
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      hidden={!isActive}
      className={styles.panel}
    >
      {isActive ? children : null}
    </section>
  );
}
