import { createContext, useContext, useState, type ReactNode } from "react";
import { useTabs } from "../hooks/useTabs";
import type { TabId } from "../types/tabs";

interface TabsContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  targetImpactRowId: number | null;
  goToImpactRow: (ideaId: number) => void;
  clearTargetImpactRow: () => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export function TabsProvider({ children }: { children: ReactNode }) {
  const { activeTab, setActiveTab } = useTabs();
  const [targetImpactRowId, setTargetImpactRowId] = useState<number | null>(null);

  const goToImpactRow = (ideaId: number) => {
    setTargetImpactRowId(ideaId);
    setActiveTab("evaluation-metrics");
  };
  const clearTargetImpactRow = () => setTargetImpactRowId(null);

  return (
    <TabsContext.Provider
      value={{ activeTab, setActiveTab, targetImpactRowId, goToImpactRow, clearTargetImpactRow }}
    >
      {children}
    </TabsContext.Provider>
  );
}

export function useTabsContext(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error("useTabsContext must be used within a TabsProvider");
  }
  return ctx;
}
