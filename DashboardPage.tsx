import { Award, Play, Home, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/ProgressBar';
import SkillCard from '../components/SkillCard';
import { scenarios } from '../data/scenarios';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { userProgress } = useApp();

  const recentScenarios = scenarios
    .filter((s) => userProgress.completedScenarios.includes(s.id))
    .slice(-3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Track your soft skills journey</p>
          </div>
          <button
            onClick={() => onNavigate('landing')}
            className="p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all"
          >
            <Home className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Level {userProgress.level}</h2>
              </div>
              <p className="text-gray-600">
                {userProgress.currentXP} / {userProgress.xpToNextLevel} XP
              </p>
            </div>
          </div>
          <ProgressBar
            value={userProgress.currentXP}
            max={userProgress.xpToNextLevel}
            color="bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SkillCard
            title="Empathy"
            score={userProgress.skillScores.empathy}
            icon="❤️"
            color="bg-pink-500"
          />
          <SkillCard
            title="Communication"
            score={userProgress.skillScores.communication}
            icon="💬"
            color="bg-blue-500"
          />
          <SkillCard
            title="Conflict Handling"
            score={userProgress.skillScores.conflictHandling}
            icon="🤝"
            color="bg-green-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              Achievements
            </h2>
            <div className="space-y-3">
              {userProgress.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                    achievement.earned
                      ? 'bg-yellow-50 border-2 border-yellow-200'
                      : 'bg-gray-50 opacity-50'
                  }`}
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Scenarios</h2>
            {recentScenarios.length > 0 ? (
              <div className="space-y-3">
                {recentScenarios.map((scenario) => (
                  <div key={scenario.id} className="p-4 bg-green-50 rounded-xl border-2 border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{scenario.title}</p>
                        <p className="text-sm text-gray-600">{scenario.difficulty}</p>
                      </div>
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No completed scenarios yet</p>
                <button
                  onClick={() => onNavigate('scenarios')}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Start your first simulation
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('scenarios')}
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start New Scenario
          </button>
        </div>
      </div>
    </div>
  );
}
