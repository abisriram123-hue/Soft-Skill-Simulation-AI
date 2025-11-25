import { TrendingUp } from 'lucide-react';

interface SkillCardProps {
  title: string;
  score: number;
  icon: string;
  color: string;
}

export default function SkillCard({ title, score, icon, color }: SkillCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        <TrendingUp className="w-5 h-5 text-green-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-gray-900">{score}</span>
        <span className="text-gray-500 mb-1">/100</span>
      </div>
      <div className="mt-3 w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
