import { Trophy, ArrowRight } from 'lucide-react';
import { Scenario } from '../types';

interface ScenarioCardProps {
  scenario: Scenario;
  onClick: () => void;
  isCompleted?: boolean;
}

export default function ScenarioCard({ scenario, onClick, isCompleted }: ScenarioCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Hard: 'bg-red-100 text-red-700',
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer group relative overflow-hidden"
    >
      {isCompleted && (
        <div className="absolute top-4 right-4">
          <Trophy className="w-5 h-5 text-yellow-500" />
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 pr-8">{scenario.title}</h3>
        <p className="text-gray-600 text-sm">{scenario.description}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[scenario.difficulty]}`}>
            {scenario.difficulty}
          </span>
          <span className="text-sm font-semibold text-blue-600">+{scenario.xpReward} XP</span>
        </div>
        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
}
