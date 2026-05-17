'use client';

import { useEffect, useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import CTAButton from '@/components/CTAButton';

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  icon: string;
}

const lessons: Lesson[] = [
  { id: 'l1', title: 'What is Blockchain?', description: 'Understand the distributed ledger technology behind all cryptocurrencies.', duration: '5 min', category: 'Basics', icon: '🔗' },
  { id: 'l2', title: 'How Wallets Work', description: 'Learn about public/private keys and how crypto wallets store your assets.', duration: '7 min', category: 'Wallets', icon: '👛' },
  { id: 'l3', title: 'Sending Transactions', description: 'Explore how transactions are created, signed, and confirmed on-chain.', duration: '6 min', category: 'Transactions', icon: '📤' },
  { id: 'l4', title: 'Common Scams', description: 'Identify phishing, rug pulls, and fake giveaways before they get you.', duration: '8 min', category: 'Security', icon: '🛡️' },
  { id: 'l5', title: 'DeFi Explained', description: 'Discover decentralized exchanges, lending protocols, and yield farming.', duration: '10 min', category: 'DeFi', icon: '🏦' },
  { id: 'l6', title: 'Stellar Network', description: 'Learn how Stellar enables fast, low-cost cross-border payments.', duration: '8 min', category: 'Stellar', icon: '⭐' },
];

const XP_PER_LEVEL = 200;

function getUserId(): string {
  let id = localStorage.getItem('cryptolearn_userId');
  if (!id) {
    id = `user_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem('cryptolearn_userId', id);
  }
  return id;
}

export default function LearnPage() {
  const [xp, setXp] = useState(0);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [readLessons, setReadLessons] = useState<string[]>([]);

  useEffect(() => {
    const userId = getUserId();
    const stored = localStorage.getItem('cryptolearn_readLessons');
    if (stored) setReadLessons(JSON.parse(stored));

    fetch(`/api/progress?userId=${userId}`)
      .then((r) => r.json())
      .then((data) => {
        setXp(data.xp ?? 0);
        setCompletedMissions(data.completedMissions ?? []);
      });
  }, []);

  async function handleReadLesson(lessonId: string) {
    if (readLessons.includes(lessonId)) return;
    const updated = [...readLessons, lessonId];
    setReadLessons(updated);
    localStorage.setItem('cryptolearn_readLessons', JSON.stringify(updated));

    const userId = getUserId();
    const res = await fetch('/api/add-xp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, amount: 25 }),
    });
    const data = await res.json();
    setXp(data.xp ?? xp);
  }

  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const levelXp = xp % XP_PER_LEVEL;
  const levelPct = Math.round((levelXp / XP_PER_LEVEL) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Learn</h1>
        <p className="text-gray-400">Read lessons to earn XP and level up your crypto knowledge.</p>
      </div>

      {/* Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="md:col-span-2 p-6 rounded-2xl bg-gray-900 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-sm">Level {level}</p>
              <p className="text-3xl font-bold text-purple-400">{xp} XP</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-purple-900/50 border border-purple-700 flex items-center justify-center text-2xl">
              🎓
            </div>
          </div>
          <ProgressBar value={levelPct} label={`Progress to Level ${level + 1}`} />
          <p className="text-gray-500 text-xs mt-2">{XP_PER_LEVEL - levelXp} XP to next level</p>
        </div>

        <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 flex flex-col gap-4">
          <div>
            <p className="text-gray-400 text-sm">Lessons Read</p>
            <p className="text-2xl font-bold text-white">{readLessons.length} / {lessons.length}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Missions Done</p>
            <p className="text-2xl font-bold text-white">{completedMissions.length}</p>
          </div>
          <CTAButton href="/missions" variant="secondary">Go to Missions →</CTAButton>
        </div>
      </div>

      {/* Lessons */}
      <h2 className="text-2xl font-bold mb-6">All Lessons</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson) => {
          const done = readLessons.includes(lesson.id);
          return (
            <div
              key={lesson.id}
              className={`p-6 rounded-2xl border transition-all ${
                done ? 'bg-gray-900/50 border-purple-800/50' : 'bg-gray-900 border-gray-800 hover:border-purple-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{lesson.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-purple-400 bg-purple-900/30 px-2 py-0.5 rounded-full">{lesson.category}</span>
                    <span className="text-xs text-gray-500">{lesson.duration}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">{lesson.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{lesson.description}</p>
                  {done ? (
                    <span className="text-green-400 text-sm">✓ Read · +25 XP earned</span>
                  ) : (
                    <button
                      onClick={() => handleReadLesson(lesson.id)}
                      className="text-sm px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors"
                    >
                      Read Lesson (+25 XP)
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
