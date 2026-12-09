import { NextResponse } from 'next/server';
import { readDB, writeDB, isAdminRequest } from '@/lib/store';

export const dynamic = 'force-dynamic';

function publicSettings(db) {
  const { adminPassword, ...rest } = db.settings;
  return { ...rest, downloadCount: db.downloads?.count ?? 0 };
}

export async function GET() {
  const db = await readDB();
  return NextResponse.json({ settings: publicSettings(db) });
}

export async function PUT(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  const allowed = [
    'firmName', 'email', 'whatsappPrimary', 'whatsappSecondary', 'phoneSudhir',
    'phoneKuldeep', 'gstin', 'address', 'lat', 'lng', 'downloadBase', 'adminPassword',
  ];
  allowed.forEach((k) => {
    if (body[k] !== undefined && body[k] !== '') {
      db.settings[k] = k === 'lat' || k === 'lng' || k === 'downloadBase' ? parseFloat(body[k]) : body[k];
    }
  });
  if (body.downloadBase !== undefined) {
    db.settings.downloadBase = parseFloat(body.downloadBase) || 0;
    db.downloads.count = Math.max(0, parseInt(body.downloadBase, 10) || 0);
  }
  if (body.downloadsCount !== undefined) {
    db.downloads.count = Math.max(0, parseInt(body.downloadsCount, 10) || 0);
  }
  await writeDB(db);
  return NextResponse.json({ ok: true, settings: publicSettings(db) });
}
