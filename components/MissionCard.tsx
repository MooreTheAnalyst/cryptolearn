'use client';

interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  category: string;
  difficulty: string;
}

interface MissionCardProps {
  mission: Mission;
  completed: boolean;
  onComplete: (missionId: string) => void;
  loading?: boolean;
}

const difficultyColor: Record<string, string> = {
  beginner: 'text-green-400 bg-green-900/30',
  intermediate: 'text-yellow-400 bg-yellow-900/30',
  advanced: 'text-red-400 bg-red-900/30',
};

export default function MissionCard({ mission, completed, onComplete, loading }: MissionCardProps) {
  return (
    <div className={`p-6 rounded-2xl border transition-all ${
      completed
        ? 'bg-gray-900/50 border-purple-800/50 opacity-80'
        : 'bg-gray-900 border-gray-800 hover:border-purple-700'
    }`}>
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-white font-semibold">{mission.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${difficultyColor[mission.difficulty] ?? 'text-gray-400 bg-gray-800'}`}>
          {mission.difficulty}
        </span>
      </div>
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{mission.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-purple-400 text-sm font-medium">+{mission.xp} XP</span>
        {completed ? (
          <span className="text-green-400 text-sm flex items-center gap-1">✓ Completed</span>
        ) : (
          <button
            onClick={() => onComplete(mission.id)}
            disabled={loading}
            className="text-sm px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
          >
            {loading ? 'Completing…' : 'Complete Mission'}
          </button>
        )}
      </div>
    </div>
  );
}
