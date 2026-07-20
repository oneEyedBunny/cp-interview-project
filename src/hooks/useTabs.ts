import { useCallback, useEffect, useState } from "react";
import { TAB_IDS, type TabId } from "../types/tabs";

const DEFAULT_TAB: TabId = "phase-1";

function readHash(): TabId {
  const hash = window.location.hash.replace("#", "");
  return (TAB_IDS as readonly string[]).includes(hash) ? (hash as TabId) : DEFAULT_TAB;
}

export function useTabs() {
  const [activeTab, setActiveTabState] = useState<TabId>(readHash);

  useEffect(() => {
    const onHashChange = () => setActiveTabState(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const setActiveTab = useCallback((tab: TabId) => {
    window.location.hash = tab;
  }, []);

  return { activeTab, setActiveTab };
}
