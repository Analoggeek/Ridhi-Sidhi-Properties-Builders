import { NextResponse } from 'next/server';
import { readDB, writeDB, isAdminRequest, hashPassword } from '@/lib/store';

export const dynamic = 'force-dynamic';

function publicSettings(db) {
  const { adminPassword, adminPasswordHash, ...rest } = db.settings;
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
    'phoneKuldeep', 'gstin', 'address', 'lat', 'lng', 'adminUsername', 'platinumMapEnabled',
  ];
  allowed.forEach((k) => {
    if (body[k] !== undefined && body[k] !== '') {
      db.settings[k] = k === 'lat' || k === 'lng' ? parseFloat(body[k]) : body[k];
    }
  });
  // Passwords are never stored in plain text — only their hash is kept.
  if (typeof body.adminPassword === 'string' && body.adminPassword.trim() !== '') {
    db.settings.adminPasswordHash = hashPassword(body.adminPassword);
    delete db.settings.adminPassword;
  }
  /* NOTE: the app-install count is intentionally NOT editable here.
     It starts at 0 and only increases when a real device installs the
     app (see app/api/downloads) — no fake/base numbers. */
  await writeDB(db);
  return NextResponse.json({ ok: true, settings: publicSettings(db) });
}
