import { NextResponse } from 'next/server';
import { readDB, writeDB, isAdminRequest } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDB();
  return NextResponse.json({ count: db.downloads?.count ?? 0 });
}

export async function POST(req) {
  const db = await readDB();
  const body = await req.json().catch(() => ({}));

  if (isAdminRequest(req) && body.base !== undefined) {
    db.downloads.count = Math.max(0, parseInt(body.base, 10) || 0);
    await writeDB(db);
    return NextResponse.json({ ok: true, count: db.downloads.count });
  }

  db.downloads.count = (db.downloads.count || 0) + 1;
  await writeDB(db);
  return NextResponse.json({ ok: true, count: db.downloads.count });
}
