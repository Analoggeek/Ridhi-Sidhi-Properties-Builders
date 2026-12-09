import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export async function readDB() {
  const raw = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

export async function writeDB(db) {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

export function newId(prefix) {
  return `${prefix}-${crypto.randomBytes(4).toString('hex')}`;
}

export const SESSION_COOKIE = 'rsp_admin_session';
export const SESSION_TOKEN = crypto
  .createHash('sha256')
  .update('ridhi-sidhi-secure-session-v1')
  .digest('hex');

export function isAdminRequest(req) {
  const cookie = req.headers.get('cookie') || '';
  return cookie.includes(`${SESSION_COOKIE}=${SESSION_TOKEN}`);
}

export function parseStoryPlatform(url = '') {
  const u = url.toLowerCase();
  if (u.includes('youtube.com') || u.includes('youtu.be')) return 'youtube';
  if (u.includes('instagram.com')) return 'instagram';
  return 'other';
}

export function extractVideoId(url = '') {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0];
    if (u.pathname.includes('/shorts/')) return u.pathname.split('/shorts/')[1].split('/')[0].split('?')[0];
    if (u.pathname.includes('/embed/')) return u.pathname.split('/embed/')[1].split('/')[0].split('?')[0];
    if (u.pathname.includes('/reel/')) return u.pathname.split('/reel/')[1].split('/')[0];
    if (u.pathname.includes('/p/')) return u.pathname.split('/p/')[1].split('/')[0];
    if (u.searchParams.get('v')) return u.searchParams.get('v');
  } catch {
    return null;
  }
  return null;
}
