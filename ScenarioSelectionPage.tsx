import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ScenarioCard from '../components/ScenarioCard';
import { scenarios } from '../data/scenarios';

interface ScenarioSelectionPageProps {
  onNavigate: (page: string, scenarioId?: string) => void;
}

export default function ScenarioSelectionPage({ onNavigate }: ScenarioSelectionPageProps) {
  const { userProgress } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => onNavigate('landing')}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Choose Your Scenario</h1>
          <p className="text-gray-600">Select a workplace conversation to practice</p>
        </div>

        <div className="space-y-4">
          {scenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              onClick={() => onNavigate('chat', scenario.id)}
              isCompleted={userProgress.completedScenarios.includes(scenario.id)}
            />
          ))}
        </div>

        <div className="mt-8 bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
          <h3 className="font-bold text-gray-900 mb-2">💡 Pro Tip</h3>
          <p className="text-gray-600 text-sm">
            Start with easier scenarios to build your skills. Each conversation helps you level up your empathy, communication, and conflict resolution abilities.
          </p>
        </div>
      </div>
    </div>
  );
}
