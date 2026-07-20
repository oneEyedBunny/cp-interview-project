import { TabsProvider } from "./context/TabsContext";
import { Header } from "./components/layout/Header";
import { TabNav } from "./components/layout/TabNav";
import { TabPanel } from "./components/layout/TabPanel";
import { IdeaList } from "./components/ideas/IdeaList";

function App() {
  return (
    <TabsProvider>
      <Header />
      <TabNav />
      <TabPanel id="phase-1">
        <IdeaList />
      </TabPanel>
      <TabPanel id="phase-2">
        <p>Phase 2 content coming soon.</p>
      </TabPanel>
      <TabPanel id="phase-3">
        <p>Phase 3 content coming soon.</p>
      </TabPanel>
      <TabPanel id="evaluation-metrics">
        <p>Evaluation metrics coming soon.</p>
      </TabPanel>
    </TabsProvider>
  );
}

export default App;
