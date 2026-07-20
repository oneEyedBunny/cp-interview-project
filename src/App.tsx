import { lazy, Suspense } from "react";
import { TabsProvider } from "./context/TabsContext";
import { Header } from "./components/layout/Header";
import { TabNav } from "./components/layout/TabNav";
import { TabPanel } from "./components/layout/TabPanel";
import { IdeaList } from "./components/ideas/IdeaList";
import { EvaluationMetricsTab } from "./components/evaluation/EvaluationMetricsTab";
import { N8nShowcase } from "./components/n8n/N8nShowcase";

// Lazy-loaded: mermaid pulls in every diagram type it supports (sequence,
// gantt, C4, git graphs, ...) even though we only render flowcharts, so this
// chunk is large. Phase 2 isn't the default tab, so it only downloads if
// someone actually clicks into it.
const ArchitectureList = lazy(() =>
  import("./components/architecture/ArchitectureList").then((m) => ({
    default: m.ArchitectureList,
  })),
);

function App() {
  return (
    <TabsProvider>
      <Header />
      <TabNav />
      <TabPanel id="phase-1">
        <IdeaList />
      </TabPanel>
      <TabPanel id="phase-2">
        <Suspense fallback={<p>Loading architecture diagrams…</p>}>
          <ArchitectureList />
        </Suspense>
      </TabPanel>
      <TabPanel id="phase-3">
        <N8nShowcase />
      </TabPanel>
      <TabPanel id="evaluation-metrics">
        <EvaluationMetricsTab />
      </TabPanel>
    </TabsProvider>
  );
}

export default App;
