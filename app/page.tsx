'use client';

import { motion } from 'framer-motion';
import CTAButton from '@/components/CTAButton';
import FeatureCard from '@/components/FeatureCard';

const features = [
  { icon: '👛', title: 'Wallet Simulation', description: 'Practice managing a crypto wallet without risking real funds.' },
  { icon: '🛡️', title: 'Scam Awareness', description: 'Learn to spot and avoid the most common crypto scams.' },
  { icon: '🎯', title: 'Interactive Missions', description: 'Complete guided missions that teach real-world crypto skills.' },
  { icon: '📚', title: 'Digital Finance Basics', description: 'Understand blockchain, DeFi, and digital assets from scratch.' },
];

const steps = [
  { step: '01', title: 'Learn', desc: 'Read bite-sized lessons on crypto fundamentals.' },
  { step: '02', title: 'Practice', desc: 'Complete interactive missions and simulations.' },
  { step: '03', title: 'Progress', desc: 'Earn XP and track your journey to crypto fluency.' },
];

const previewMissions = [
  { title: 'What is Crypto?', xp: 50, difficulty: 'Beginner' },
  { title: 'Set Up a Wallet', xp: 75, difficulty: 'Beginner' },
  { title: 'Spot a Scam', xp: 100, difficulty: 'Beginner' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/30 via-transparent to-transparent pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl"
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-purple-400 uppercase mb-4 px-3 py-1 rounded-full border border-purple-800 bg-purple-950/50">
            Open Source · Powered by Stellar
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Learn Crypto{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              the Simple Way
            </span>
          </h1>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            CryptoLearn helps beginners understand digital finance through interactive lessons, simulations, and guided missions.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <CTAButton href="/learn">Start Learning</CTAButton>
            <CTAButton href="/missions" variant="secondary">Explore Missions</CTAButton>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything you need to{' '}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">get started</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-900/50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-purple-900/50 border border-purple-700 flex items-center justify-center text-purple-400 font-bold text-lg mb-4">
                  {step}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Missions Preview */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Featured Missions</h2>
          <CTAButton href="/missions" variant="secondary">View All →</CTAButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewMissions.map(({ title, xp, difficulty }) => (
            <div key={title} className="p-6 rounded-2xl bg-gray-900 border border-gray-800">
              <span className="text-xs text-green-400 bg-green-900/30 px-2 py-1 rounded-full">{difficulty}</span>
              <h3 className="text-white font-semibold mt-3 mb-2">{title}</h3>
              <p className="text-purple-400 text-sm font-medium">+{xp} XP</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Source */}
      <section className="bg-gradient-to-r from-purple-950/40 to-blue-950/40 border-y border-gray-800 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Open Source & Free</h2>
          <p className="text-gray-400 mb-8">
            CryptoLearn is fully open source. Contribute, fork, or build on top of it. Education should be accessible to everyone.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white transition-colors text-sm font-semibold"
          >
            ⭐ Star on GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
