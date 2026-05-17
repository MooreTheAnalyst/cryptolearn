import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            CryptoLearn
          </span>
          <p className="text-gray-500 text-sm mt-1">Learn crypto by actually using it.</p>
        </div>
        <div className="flex gap-6 text-sm text-gray-500">
          <Link href="/missions" className="hover:text-white transition-colors">Missions</Link>
          <Link href="/learn" className="hover:text-white transition-colors">Learn</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            GitHub
          </a>
        </div>
        <p className="text-gray-600 text-xs">© 2026 CryptoLearn · Open Source</p>
      </div>
    </footer>
  );
}
