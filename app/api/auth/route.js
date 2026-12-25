import { NextResponse } from 'next/server';
import { readDB, SESSION_COOKIE, SESSION_TOKEN, hashPassword } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const { username, password } = await req.json().catch(() => ({}));
  const db = await readDB();

  const suppliedUsername = typeof username === 'string' ? username.trim().toLowerCase() : '';
  const expectedUsername = (process.env.ADMIN_USERNAME || db.settings.adminUsername || 'sudhir')
    .trim()
    .toLowerCase();

  let expectedHash = '';
  if (process.env.ADMIN_PASSWORD) {
    expectedHash = hashPassword(process.env.ADMIN_PASSWORD);
  } else if (db.settings.adminPasswordHash) {
    expectedHash = db.settings.adminPasswordHash;
  } else if (db.settings.adminPassword) {
    // legacy plain-text fallback for databases created before hashing
    expectedHash = hashPassword(db.settings.adminPassword);
  }

  const valid =
    suppliedUsername === expectedUsername &&
    typeof password === 'string' &&
    password !== '' &&
    expectedHash !== '' &&
    hashPassword(password) === expectedHash;

  if (valid) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, SESSION_TOKEN, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === 'production',
    });
    return res;
  }
  return NextResponse.json({ ok: false, error: 'Galat username ya password' }, { status: 401 });
}

export async function GET(req) {
  const cookie = req.headers.get('cookie') || '';
  const ok = cookie.includes(`${SESSION_COOKIE}=${SESSION_TOKEN}`);
  return NextResponse.json({ ok });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
