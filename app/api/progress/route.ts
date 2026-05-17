import { getDb } from '@/lib/db';
import { type NextRequest } from 'next/server';

export function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) {
    return Response.json({ error: 'userId required' }, { status: 400 });
  }

  const db = getDb();
  const row = db.prepare('SELECT * FROM user_progress WHERE userId = ?').get(userId) as
    | { userId: string; xp: number; completedMissions: string }
    | undefined;

  if (!row) {
    return Response.json({ userId, xp: 0, completedMissions: [] });
  }

  return Response.json({ userId: row.userId, xp: row.xp, completedMissions: JSON.parse(row.completedMissions) });
}
