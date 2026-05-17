import { getDb } from '@/lib/db';

export async function POST(request: Request) {
  const { userId, amount } = await request.json();
  if (!userId || typeof amount !== 'number') {
    return Response.json({ error: 'userId and amount required' }, { status: 400 });
  }

  const db = getDb();
  db.prepare(`
    INSERT INTO user_progress (userId, xp, completedMissions)
    VALUES (?, ?, '[]')
    ON CONFLICT(userId) DO UPDATE SET xp = xp + excluded.xp
  `).run(userId, amount);

  const row = db.prepare('SELECT xp FROM user_progress WHERE userId = ?').get(userId) as { xp: number };
  return Response.json({ success: true, xp: row.xp });
}
