'use client';

import { useEffect, useState } from 'react';
import MissionCard from '@/components/MissionCard';
import ProgressBar from '@/components/ProgressBar';

interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  category: string;
  difficulty: string;
}

function getUserId(): string {
  let id = localStorage.getItem('cryptolearn_userId');
  if (!id) {
    id = `user_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem('cryptolearn_userId', id);
  }
  return id;
}

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [xp, setXp] = useState(0);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    const userId = getUserId();
    Promise.all([
      fetch('/api/missions').then((r) => r.json()),
      fetch(`/api/progress?userId=${userId}`).then((r) => r.json()),
    ]).then(([missionsData, progressData]) => {
      setMissions(missionsData);
      setCompleted(progressData.completedMissions ?? []);
      setXp(progressData.xp ?? 0);
    });
  }, []);

  async function handleComplete(missionId: string) {
    const userId = getUserId();
    setLoading(missionId);
    const res = await fetch('/api/complete-mission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, missionId }),
    });
    const data = await res.json();
    setCompleted(data.completedMissions ?? []);
    setXp(data.xp ?? xp);
    setLoading(null);
  }

  const totalXp = missions.reduce((sum, m) => sum + m.xp, 0);
  const progressPct = totalXp > 0 ? Math.round((completed.length / missions.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Missions</h1>
        <p className="text-gray-400 mb-6">Complete missions to earn XP and build your crypto knowledge.</p>

        <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">Your Progress</p>
            <p className="text-3xl font-bold text-purple-400">{xp} XP</p>
            <p className="text-gray-500 text-sm mt-1">{completed.length} / {missions.length} missions completed</p>
          </div>
          <div className="w-full sm:w-64">
            <ProgressBar value={progressPct} label="Overall Progress" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {missions.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            completed={completed.includes(mission.id)}
            onComplete={handleComplete}
            loading={loading === mission.id}
          />
        ))}
      </div>
    </div>
  );
}
