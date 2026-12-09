import { NextResponse } from 'next/server';
import { readDB, writeDB, newId, isAdminRequest } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await readDB();
  return NextResponse.json({ projects: db.projects });
}

export async function POST(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  const project = {
    id: newId('pj'),
    title: (body.title || 'New Project').trim(),
    status: body.status || 'Ongoing',
    size: body.size || '',
    location: body.location || 'Sri Ganganagar, Rajasthan',
    description: body.description || '',
    features: (body.features || '').split(',').map((f) => f.trim()).filter(Boolean),
    image: (body.image || '').trim(),
    lat: parseFloat(body.lat) || 29.9227,
    lng: parseFloat(body.lng) || 73.878,
    featured: !!body.featured,
    tone: body.tone || 'forest',
  };
  db.projects.unshift(project);
  await writeDB(db);
  return NextResponse.json({ ok: true, project });
}

export async function PUT(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  const project = db.projects.find((p) => p.id === body.id);
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const fields = ['title', 'status', 'size', 'location', 'description', 'tone', 'image'];
  fields.forEach((f) => {
    if (body[f] !== undefined) project[f] = f === 'image' ? String(body[f]).trim() : body[f];
  });
  if (body.features !== undefined) {
    project.features = Array.isArray(body.features)
      ? body.features
      : String(body.features).split(',').map((f) => f.trim()).filter(Boolean);
  }
  if (body.lat !== undefined) project.lat = parseFloat(body.lat) || project.lat;
  if (body.lng !== undefined) project.lng = parseFloat(body.lng) || project.lng;
  if (body.featured !== undefined) project.featured = !!body.featured;
  await writeDB(db);
  return NextResponse.json({ ok: true, project });
}

export async function DELETE(req) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const db = await readDB();
  db.projects = db.projects.filter((p) => p.id !== body.id);
  await writeDB(db);
  return NextResponse.json({ ok: true });
}
