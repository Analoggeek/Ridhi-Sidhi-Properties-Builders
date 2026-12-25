import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import seedData from '@/data/db.json';

/* ============================================================
   Storage layer — works everywhere:
   1. Local / VPS  -> data/db.json (writable, persistent)
   2. Vercel (no DB) -> /tmp + in-memory fallback (never crashes;
      admin edits last for warm instances, seed is the base)
   3. Vercel + Upstash/Vercel KV env vars -> fully persistent
      (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
       or KV_REST_API_URL + KV_REST_API_TOKEN)
   ============================================================ */

const LOCAL_PATH = path.join(process.cwd(), 'data', 'db.json');
const TMP_PATH = path.join('/tmp', 'rsp-db.json');

const KV_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

let memory = null;

function cloneSeed() {
  return JSON.parse(JSON.stringify(seedData));
}

function safeMerge(db) {
  // guarantee shape even if stored data is partial/corrupt
  const base = cloneSeed();
  if (!db || typeof db !== 'object') return base;
  return {
    settings: { ...base.settings, ...(db.settings || {}) },
    stories: Array.isArray(db.stories) ? db.stories : base.stories,
    projects: Array.isArray(db.projects) ? db.projects : base.projects,
    constructionPlots: Array.isArray(db.constructionPlots) ? db.constructionPlots : base.constructionPlots || [],
    downloads: { ...base.downloads, ...(db.downloads || {}) },
  };
}

async function kvGet() {
  try {
    const res = await fetch(`${KV_URL}/get/rsp_db`, {
      headers: { Authorization: `Bearer ${KV_TOKEN}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.result ? JSON.parse(data.result) : null;
  } catch {
    return null;
  }
}

async function kvSet(db) {
  try {
    await fetch(`${KV_URL}/set/rsp_db`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(db)),
    });
    return true;
  } catch {
    return false;
  }
}

export async function readDB() {
  if (memory) return memory;

  if (KV_URL && KV_TOKEN) {
    const db = await kvGet();
    if (db) {
      memory = safeMerge(db);
      return memory;
    }
  }

  for (const p of [LOCAL_PATH, TMP_PATH]) {
    try {
      const raw = await fs.readFile(p, 'utf-8');
      memory = safeMerge(JSON.parse(raw));
      return memory;
    } catch {
      /* try next */
    }
  }

  memory = cloneSeed();
  return memory;
}

export async function writeDB(db) {
  memory = safeMerge(db);

  if (KV_URL && KV_TOKEN) {
    await kvSet(memory);
    return;
  }

  // try local (dev/VPS) then /tmp (serverless) — never throw
  for (const p of [LOCAL_PATH, TMP_PATH]) {
    try {
      await fs.mkdir(path.dirname(p), { recursive: true });
      await fs.writeFile(p, JSON.stringify(memory, null, 2), 'utf-8');
      return;
    } catch {
      /* try next */
    }
  }
}

export function newId(prefix) {
  return `${prefix}-${crypto.randomBytes(4).toString('hex')}`;
}

export function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password || '')).digest('hex');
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
