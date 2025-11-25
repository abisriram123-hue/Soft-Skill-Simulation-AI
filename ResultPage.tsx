import { Trophy, ArrowRight, Home } from 'lucide-react';
import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SimulationResult } from '../types';
import ProgressBar from '../components/ProgressBar';

interface ResultPageProps {
  result: SimulationResult;
  onNavigate: (page: string) => void;
}

export default function ResultPage({ result, onNavigate }: ResultPageProps) {
  const { updateProgress, userProgress } = useApp();

  useEffect(() => {
    const mistakes = generateMistakes(result.skillScores);
    const newAchievements = checkAchievements(result);

    updateProgress({
      ...result,
      mistakes,
      newAchievements,
    });
  }, []);

  const generateMistakes = (scores: typeof result.skillScores) => {
    const mistakes = [];

    if (scores.empathy < 70) {
      mistakes.push({
        message: 'Limited empathy shown',
        improvement: 'Try to acknowledge the other person\'s feelings more explicitly. Use phrases like "I understand how you feel" or "That must be difficult."',
      });
    }

    if (scores.communication < 70) {
      mistakes.push({
        message: 'Communication could be clearer',
        improvement: 'Be more specific and direct in your responses. Use concrete examples and avoid vague statements.',
      });
    }

    if (scores.conflictHandling < 70) {
      mistakes.push({
        message: 'Conflict resolution needs work',
        improvement: 'Focus on finding common ground and collaborative solutions. Use phrases like "Let\'s work together" or "How can we solve this together?"',
      });
    }

    return mistakes;
  };

  const checkAchievements = (simResult: SimulationResult) => {
    const newAchievements = [];

    if (!userProgress.achievements.find((a) => a.id === 'first_sim')?.earned) {
      newAchievements.push(userProgress.achievements.find((a) => a.id === 'first_sim')!);
    }

    if (simResult.skillScores.empathy >= 90) {
      const empathyAch = userProgress.achievements.find((a) => a.id === 'empathy_master');
      if (empathyAch && !empathyAch.earned) {
        newAchievements.push(empathyAch);
      }
    }

    return newAchievements;
  };

  const mistakes = generateMistakes(result.skillScores);
  const newAchievements = checkAchievements(result);
  const averageScore = Math.round(
    (result.skillScores.empathy + result.skillScores.communication + result.skillScores.conflictHandling) / 3
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <Trophy className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Simulation Complete!</h1>
          <p className="text-xl text-gray-600">Here's how you performed</p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <p className="text-gray-600 mb-2">Overall Performance</p>
            <div className="text-6xl font-bold text-gray-900 mb-2">{averageScore}</div>
            <p className="text-gray-500">out of 100</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-pink-50 rounded-2xl p-6 text-center border-2 border-pink-200">
              <p className="text-sm text-gray-600 mb-2">Empathy</p>
              <p className="text-3xl font-bold text-pink-600">{result.skillScores.empathy}</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 text-center border-2 border-blue-200">
              <p className="text-sm text-gray-600 mb-2">Communication</p>
              <p className="text-3xl font-bold text-blue-600">{result.skillScores.communication}</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-6 text-center border-2 border-green-200">
              <p className="text-sm text-gray-600 mb-2">Conflict Handling</p>
              <p className="text-3xl font-bold text-green-600">{result.skillScores.conflictHandling}</p>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-2xl p-6 text-center border-2 border-yellow-200">
            <p className="text-gray-600 mb-2">Experience Earned</p>
            <p className="text-4xl font-bold text-yellow-700">+{result.xpEarned} XP</p>
          </div>
        </div>

        {newAchievements.length > 0 && (
          <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-500" />
              New Achievements Unlocked!
            </h2>
            <div className="space-y-3">
              {newAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 p-4 bg-yellow-50 rounded-xl border-2 border-yellow-200"
                >
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <p className="font-bold text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Areas for Improvement</h2>
          {mistakes.length > 0 ? (
            <div className="space-y-4">
              {mistakes.map((mistake, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
                  <p className="font-semibold text-gray-900 mb-2">{mistake.message}</p>
                  <p className="text-sm text-gray-600">💡 {mistake.improvement}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-green-50 rounded-xl">
              <p className="text-xl font-semibold text-green-700">Excellent work! No major areas for improvement.</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <p className="text-gray-700">Active listening and empathy help build trust in difficult conversations</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <p className="text-gray-700">Clear communication prevents misunderstandings and confusion</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <p className="text-gray-700">Collaborative problem-solving leads to better outcomes than confrontation</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('scenarios')}
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            Try Another Scenario
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-2xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
