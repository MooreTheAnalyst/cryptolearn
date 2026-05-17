# CryptoLearn

> **Learn crypto by actually using it.**

CryptoLearn is a beginner-friendly, open-source crypto education platform powered by Stellar. It helps beginners learn digital finance through interactive lessons, simulations, and guided missions.

This is an early-stage MVP (40% complete). Contributions welcome.

---

## Features

- 🏠 **Landing page** — hero, features, how-it-works, missions preview
- 🎯 **Missions system** — complete missions to earn XP, backed by SQLite
- 📚 **Learn dashboard** — read lessons, track progress, level up
- ℹ️ **About page** — project mission, values, Stellar alignment, roadmap
- 🗄️ **Lightweight backend** — Next.js API routes + SQLite (no external services)

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | Next.js 16 (App Router), TypeScript, Tailwind CSS, Framer Motion |
| Backend   | Next.js API Routes                |
| Storage   | SQLite via `better-sqlite3`       |
| Auth      | None — random `userId` in localStorage |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/MooreTheAnalyst/cryptolearn.git
cd cryptolearn

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The SQLite database is created automatically at `data/cryptolearn.db` on first run.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
cryptolearn/
├── app/
│   ├── page.tsx              # Landing page (/)
│   ├── missions/page.tsx     # Missions page (/missions)
│   ├── learn/page.tsx        # Learn dashboard (/learn)
│   ├── about/page.tsx        # About page (/about)
│   ├── layout.tsx            # Root layout
│   └── api/
│       ├── missions/         # GET /api/missions
│       ├── progress/         # GET /api/progress?userId=xxx
│       ├── complete-mission/ # POST /api/complete-mission
│       └── add-xp/           # POST /api/add-xp
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── MissionCard.tsx
│   ├── FeatureCard.tsx
│   ├── ProgressBar.tsx
│   └── CTAButton.tsx
├── lib/
│   └── db.ts                 # SQLite connection + schema
└── data/
    └── cryptolearn.db        # Auto-created SQLite database
```

---

## API Reference

### `GET /api/missions`
Returns all available missions.

```json
[
  { "id": "mission-1", "title": "What is Crypto?", "xp": 50, "difficulty": "beginner", ... }
]
```

### `GET /api/progress?userId=<id>`
Returns XP and completed missions for a user.

```json
{ "userId": "user_abc123", "xp": 125, "completedMissions": ["mission-1", "mission-2"] }
```

### `POST /api/complete-mission`
Marks a mission as complete and awards XP.

```json
// Request
{ "userId": "user_abc123", "missionId": "mission-1" }

// Response
{ "success": true, "xp": 175, "completedMissions": ["mission-1", "mission-2", "mission-3"] }
```

### `POST /api/add-xp`
Adds XP to a user (used when reading lessons).

```json
// Request
{ "userId": "user_abc123", "amount": 25 }

// Response
{ "success": true, "xp": 200 }
```

---

## User Identity

No login required. A random `userId` is generated and stored in `localStorage` on first visit. This keeps the MVP simple while still persisting progress across sessions on the same device.

---

## Roadmap

| Phase | Status  | Features |
|-------|---------|----------|
| MVP   | ✅ Now  | Landing, missions, learn, about, XP tracking |
| v0.2  | 🔜 Next | Wallet simulator, transaction sandbox, leaderboard |
| v0.3  | 🔮 Future | Stellar testnet integration, certificates, mobile app |

---

## Contributing

This is an open-source project. PRs, issues, and ideas are welcome.

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes
4. Open a pull request

---

## License

MIT — see [LICENSE](./LICENSE) for details.
