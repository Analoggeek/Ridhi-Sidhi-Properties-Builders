import { NextResponse } from 'next/server';
import { readDB, writeDB, newId, isAdminRequest, parseStoryPlatform, extractVideoId } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDB();
  return NextResponse.json({ stories: db.stories });
}

export async function POST(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();

  if (body.action === 'like') {
    const story = db.stories.find((s) => s.id === body.id);
    if (!story) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    story.likes = Math.max(0, (story.likes || 0) + (body.delta === -1 ? -1 : 1));
    await writeDB(db);
    return NextResponse.json({ ok: true, likes: story.likes });
  }

  if (!body.url) return NextResponse.json({ error: 'URL required' }, { status: 400 });
  const story = {
    id: newId('st'),
    url: body.url.trim(),
    title: (body.title || 'Untitled story').trim(),
    platform: parseStoryPlatform(body.url),
    videoId: extractVideoId(body.url),
    likes: 0,
    pinned: !!body.pinned,
    createdAt: new Date().toISOString(),
  };
  db.stories.unshift(story);
  await writeDB(db);
  return NextResponse.json({ ok: true, story });
}

export async function PUT(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  const story = db.stories.find((s) => s.id === body.id);
  if (!story) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (body.title !== undefined) story.title = body.title;
  if (body.url !== undefined) {
    story.url = body.url;
    story.platform = parseStoryPlatform(body.url);
    story.videoId = extractVideoId(body.url);
  }
  if (body.pinned !== undefined) story.pinned = !!body.pinned;
  await writeDB(db);
  return NextResponse.json({ ok: true, story });
}

export async function DELETE(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  db.stories = db.stories.filter((s) => s.id !== body.id);
  await writeDB(db);
  return NextResponse.json({ ok: true });
}
