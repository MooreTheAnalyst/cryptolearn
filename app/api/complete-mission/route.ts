import { getDb } from '@/lib/db';

export async function POST(request: Request) {
  const { userId, missionId } = await request.json();
  if (!userId || !missionId) {
    return Response.json({ error: 'userId and missionId required' }, { status: 400 });
  }

  const db = getDb();

  const mission = db.prepare('SELECT * FROM missions WHERE id = ?').get(missionId) as
    | { id: string; xp: number }
    | undefined;
  if (!mission) {
    return Response.json({ error: 'Mission not found' }, { status: 404 });
  }

  const row = db.prepare('SELECT * FROM user_progress WHERE userId = ?').get(userId) as
    | { userId: string; xp: number; completedMissions: string }
    | undefined;

  const completed: string[] = row ? JSON.parse(row.completedMissions) : [];
  if (completed.includes(missionId)) {
    return Response.json({ message: 'Already completed', xp: row!.xp });
  }

  completed.push(missionId);
  const newXp = (row?.xp ?? 0) + mission.xp;

  db.prepare(`
    INSERT INTO user_progress (userId, xp, completedMissions)
    VALUES (?, ?, ?)
    ON CONFLICT(userId) DO UPDATE SET xp = excluded.xp, completedMissions = excluded.completedMissions
  `).run(userId, newXp, JSON.stringify(completed));

  return Response.json({ success: true, xp: newXp, completedMissions: completed });
}
