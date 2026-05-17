import { getDb } from '@/lib/db';

export function GET() {
  const db = getDb();
  const missions = db.prepare('SELECT * FROM missions').all();
  return Response.json(missions);
}
