import CTAButton from '@/components/CTAButton';

const values = [
  { icon: '🎓', title: 'Education First', desc: 'We believe financial literacy is a right, not a privilege. CryptoLearn makes crypto education accessible to everyone.' },
  { icon: '🔓', title: 'Open Source', desc: 'Every line of code is public. Fork it, contribute to it, or build your own version on top of it.' },
  { icon: '🛡️', title: 'Safety Focused', desc: 'We teach scam awareness and safe practices before anything else. Protecting beginners is our top priority.' },
  { icon: '⭐', title: 'Powered by Stellar', desc: 'Stellar\'s fast, low-cost network makes it the ideal foundation for learning real-world digital finance.' },
];

const roadmap = [
  { phase: 'MVP', status: 'current', items: ['Landing page', 'Missions system', 'Learn dashboard', 'XP tracking'] },
  { phase: 'v0.2', status: 'next', items: ['Wallet simulator', 'Transaction sandbox', 'More missions', 'Leaderboard'] },
  { phase: 'v0.3', status: 'future', items: ['Stellar testnet integration', 'Community challenges', 'Certificates', 'Mobile app'] },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block text-xs font-semibold tracking-widest text-purple-400 uppercase mb-4 px-3 py-1 rounded-full border border-purple-800 bg-purple-950/50">
          Open Source MVP
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About{' '}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            CryptoLearn
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          CryptoLearn is a beginner-friendly crypto education platform that helps people learn digital finance through interactive lessons, simulations, and guided missions — without needing any prior knowledge.
        </p>
      </div>

      {/* Mission Statement */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-purple-950/40 to-blue-950/40 border border-purple-800/50 mb-16 text-center">
        <p className="text-xl text-white font-medium leading-relaxed">
          "Most people are afraid of crypto because they don't understand it. We're here to change that — one lesson at a time."
        </p>
      </div>

      {/* Values */}
      <h2 className="text-2xl font-bold mb-8">Our Values</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {values.map(({ icon, title, desc }) => (
          <div key={title} className="p-6 rounded-2xl bg-gray-900 border border-gray-800">
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Stellar Alignment */}
      <div className="p-8 rounded-2xl bg-gray-900 border border-gray-800 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">⭐</span>
          <h2 className="text-2xl font-bold">Why Stellar?</h2>
        </div>
        <div className="space-y-3 text-gray-400 text-sm leading-relaxed">
          <p>Stellar is built for financial inclusion — fast transactions, minimal fees, and a focus on making financial services accessible to everyone. That mission aligns perfectly with CryptoLearn.</p>
          <p>In future versions, CryptoLearn will integrate with the Stellar testnet so learners can practice real transactions in a safe, consequence-free environment before touching real funds.</p>
          <p>Stellar's developer ecosystem and educational resources make it the ideal network for a platform focused on teaching, not trading.</p>
        </div>
      </div>

      {/* Roadmap */}
      <h2 className="text-2xl font-bold mb-8">Roadmap</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {roadmap.map(({ phase, status, items }) => (
          <div
            key={phase}
            className={`p-6 rounded-2xl border ${
              status === 'current'
                ? 'bg-purple-950/30 border-purple-700'
                : 'bg-gray-900 border-gray-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="font-bold text-white">{phase}</span>
              {status === 'current' && (
                <span className="text-xs text-purple-400 bg-purple-900/50 px-2 py-0.5 rounded-full">Current</span>
              )}
              {status === 'next' && (
                <span className="text-xs text-blue-400 bg-blue-900/30 px-2 py-0.5 rounded-full">Next</span>
              )}
            </div>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item} className="text-gray-400 text-sm flex items-center gap-2">
                  <span className={status === 'current' ? 'text-purple-400' : 'text-gray-600'}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center p-10 rounded-2xl bg-gray-900 border border-gray-800">
        <h2 className="text-2xl font-bold mb-3">Ready to start learning?</h2>
        <p className="text-gray-400 mb-6">Join the mission to make crypto education accessible to everyone.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <CTAButton href="/learn">Start Learning</CTAButton>
          <CTAButton href="/missions" variant="secondary">Explore Missions</CTAButton>
        </div>
      </div>
    </div>
  );
}
