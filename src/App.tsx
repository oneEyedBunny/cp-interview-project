import { TabsProvider } from "./context/TabsContext";
import { Header } from "./components/layout/Header";
import { TabNav } from "./components/layout/TabNav";
import { TabPanel } from "./components/layout/TabPanel";
import { IdeaList } from "./components/ideas/IdeaList";
import { EvaluationMetricsTab } from "./components/evaluation/EvaluationMetricsTab";
import { ArchitectureList } from "./components/architecture/ArchitectureList";
import { N8nShowcase } from "./components/n8n/N8nShowcase";

function App() {
  return (
    <TabsProvider>
      <Header />
      <TabNav />
      <TabPanel id="phase-1">
        <IdeaList />
      </TabPanel>
      <TabPanel id="phase-2">
        <ArchitectureList />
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
