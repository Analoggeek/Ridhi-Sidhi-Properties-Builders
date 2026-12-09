import { NextResponse } from 'next/server';
import { readDB, SESSION_COOKIE, SESSION_TOKEN } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const { password } = await req.json().catch(() => ({}));
  const db = await readDB();
  const valid = process.env.ADMIN_PASSWORD || db.settings.adminPassword;
  if (password && password === valid) {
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
  return NextResponse.json({ ok: false, error: 'Galat password' }, { status: 401 });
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
