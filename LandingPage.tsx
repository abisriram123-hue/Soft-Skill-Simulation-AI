import { Sparkles, BarChart3 } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-3xl mb-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            MentorAI
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-2">
            Soft Skills Training Simulator
          </p>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Practice real workplace conversations with AI. Build empathy, improve communication, and master conflict resolution.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
            <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center">
              <div className="text-6xl">💬</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('scenarios')}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Start Simulation
            </button>

            <button
              onClick={() => onNavigate('dashboard')}
              className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-2xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-5 h-5" />
              Dashboard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-sm text-gray-600">Real-world scenarios</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-2">📈</div>
            <p className="text-sm text-gray-600">Track your progress</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-sm text-gray-600">Earn achievements</p>
          </div>
        </div>
      </div>
    </div>
  );
}
