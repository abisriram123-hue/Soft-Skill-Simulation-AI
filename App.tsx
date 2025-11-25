import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ScenarioSelectionPage from './pages/ScenarioSelectionPage';
import ChatSimulationPage from './pages/ChatSimulationPage';
import ResultPage from './pages/ResultPage';
import { SimulationResult } from './types';

type Page = 'landing' | 'dashboard' | 'scenarios' | 'chat' | 'result';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('');
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  const handleNavigate = (page: string, data?: unknown) => {
    if (page === 'chat' && typeof data === 'string') {
      setSelectedScenarioId(data);
    }
    if (page === 'result' && data) {
      setSimulationResult(data as SimulationResult);
    }
    setCurrentPage(page as Page);
  };

  return (
    <AppProvider>
      {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'dashboard' && <DashboardPage onNavigate={handleNavigate} />}
      {currentPage === 'scenarios' && <ScenarioSelectionPage onNavigate={handleNavigate} />}
      {currentPage === 'chat' && selectedScenarioId && (
        <ChatSimulationPage scenarioId={selectedScenarioId} onNavigate={handleNavigate} />
      )}
      {currentPage === 'result' && simulationResult && (
        <ResultPage result={simulationResult} onNavigate={handleNavigate} />
      )}
    </AppProvider>
  );
}

export default App;
