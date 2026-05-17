import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'cryptolearn.db');

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    const fs = require('fs');
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    initSchema(db);
  }
  return db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS missions (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      xp INTEGER NOT NULL DEFAULT 50,
      category TEXT NOT NULL DEFAULT 'basics',
      difficulty TEXT NOT NULL DEFAULT 'beginner'
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      userId TEXT PRIMARY KEY,
      xp INTEGER NOT NULL DEFAULT 0,
      completedMissions TEXT NOT NULL DEFAULT '[]'
    );

    INSERT OR IGNORE INTO missions VALUES
      ('mission-1', 'What is Crypto?', 'Learn the basics of cryptocurrency and blockchain technology.', 50, 'basics', 'beginner'),
      ('mission-2', 'Set Up a Wallet', 'Understand how crypto wallets work and how to stay safe.', 75, 'wallets', 'beginner'),
      ('mission-3', 'Spot a Scam', 'Learn to identify common crypto scams and protect yourself.', 100, 'security', 'beginner'),
      ('mission-4', 'Send & Receive', 'Simulate sending and receiving digital assets.', 100, 'transactions', 'beginner'),
      ('mission-5', 'DeFi Basics', 'Explore decentralized finance concepts and protocols.', 150, 'defi', 'intermediate'),
      ('mission-6', 'Stellar Network', 'Discover how Stellar enables fast, low-cost transactions.', 150, 'stellar', 'intermediate');
  `);
}
