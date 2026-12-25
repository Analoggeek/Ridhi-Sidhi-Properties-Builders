import { NextResponse } from 'next/server';
import { readDB, writeDB, newId, isAdminRequest } from '@/lib/store';

export const dynamic = 'force-dynamic';

/* ============================================================
   Platinum Map — construction / highlighted house plots
   GET    -> public list (website map par animation + videos)
   POST   -> admin adds a plot (position x/y/w/h in % of map,
             videos = YouTube/Instagram links, one per line/array)
   PUT    -> admin edits a plot
   DELETE -> admin removes a plot
   ============================================================ */

const STATUSES = ['Foundation', 'Structure', 'Brickwork', 'Finishing', 'Under Construction', 'Completed'];

function clampPct(v, fallback, min = 0, max = 100) {
  const n = parseFloat(v);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function cleanVideos(input) {
  const arr = Array.isArray(input)
    ? input
    : String(input || '').split(/[\n,]+/);
  return arr.map((v) => String(v).trim()).filter(Boolean).slice(0, 12);
}

function cleanPlot(body, existing = {}) {
  const plotNumber = String(body.plotNumber ?? existing.plotNumber ?? '')
    .toUpperCase()
    .replace(/\s+/g, '')
    .trim();
  return {
    plotNumber,
    title: (body.title ?? existing.title ?? '').toString().trim() || `House ${plotNumber} — Construction`,
    status: STATUSES.includes(body.status) ? body.status : existing.status || 'Under Construction',
    progress: Math.round(clampPct(body.progress ?? existing.progress ?? 0, 0, 0, 100)),
    size: (body.size ?? existing.size ?? '').toString().trim(),
    note: (body.note ?? existing.note ?? '').toString().trim(),
    videos: body.videos !== undefined ? cleanVideos(body.videos) : existing.videos || [],
    x: clampPct(body.x ?? existing.x ?? 50, 50),
    y: clampPct(body.y ?? existing.y ?? 50, 50),
    w: clampPct(body.w ?? existing.w ?? 6, 6, 1.5, 40),
    h: clampPct(body.h ?? existing.h ?? 3, 3, 0.8, 30),
  };
}

export async function GET() {
  const db = await readDB();
  return NextResponse.json({ constructionPlots: db.constructionPlots || [] });
}

export async function POST(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if (!String(body.plotNumber || '').trim()) {
    return NextResponse.json({ error: 'Plot / house number required (e.g. X-101)' }, { status: 400 });
  }
  const db = await readDB();
  const plot = { id: newId('cp'), ...cleanPlot(body), createdAt: new Date().toISOString() };
  db.constructionPlots = db.constructionPlots || [];
  db.constructionPlots.unshift(plot);
  await writeDB(db);
  return NextResponse.json({ ok: true, plot });
}

export async function PUT(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  const plot = (db.constructionPlots || []).find((p) => p.id === body.id);
  if (!plot) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  Object.assign(plot, cleanPlot(body, plot));
  await writeDB(db);
  return NextResponse.json({ ok: true, plot });
}

export async function DELETE(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  db.constructionPlots = (db.constructionPlots || []).filter((p) => p.id !== body.id);
  await writeDB(db);
  return NextResponse.json({ ok: true });
}
