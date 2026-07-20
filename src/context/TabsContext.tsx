import { createContext, useContext, type ReactNode } from "react";
import { useTabs } from "../hooks/useTabs";
import type { TabId } from "../types/tabs";

interface TabsContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export function TabsProvider({ children }: { children: ReactNode }) {
  const { activeTab, setActiveTab } = useTabs();
  return <TabsContext.Provider value={{ activeTab, setActiveTab }}>{children}</TabsContext.Provider>;
}

export function useTabsContext(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error("useTabsContext must be used within a TabsProvider");
  }
  return ctx;
}
