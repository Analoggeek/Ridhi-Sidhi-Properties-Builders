import { NextResponse } from 'next/server';
import { readDB, writeDB } from '@/lib/store';

export const dynamic = 'force-dynamic';

/* Real install counter only.
   GET  -> current count (starts at 0, no fake/base numbers anywhere)
   POST -> increments by 1, but ONLY when the client confirms a real
           install ({ installed: true } sent after the browser's
           `appinstalled` event / accepted install prompt).           */
export async function GET() {
  const db = await readDB();
  return NextResponse.json({ count: db.downloads?.count ?? 0 });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const db = await readDB();

  if (body?.installed !== true) {
    return NextResponse.json({ ok: false, error: 'install not confirmed', count: db.downloads?.count ?? 0 }, { status: 400 });
  }

  db.downloads.count = (db.downloads.count || 0) + 1;
  await writeDB(db);
  return NextResponse.json({ ok: true, count: db.downloads.count });
}
