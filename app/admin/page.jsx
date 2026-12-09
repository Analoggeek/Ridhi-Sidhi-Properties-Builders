'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoMark } from '@/components/Logo';

const TABS = [
  { id: 'stories', label: 'Stories / Reels' },
  { id: 'projects', label: 'Projects' },
  { id: 'settings', label: 'Settings' },
];

const api = {
  get: (url) => fetch(url, { credentials: 'include' }).then((r) => r.json()),
  send: (url, method, body) =>
    fetch(url, {
      method,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
};

function Field({ label, value, onChange, placeholder, type = 'text', area = false }) {
  const cls =
    'mt-1.5 w-full rounded-xl border border-ink/12 bg-white/70 px-4 py-3 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-brass/70';
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-brass">{label}</span>
      {area ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={cls} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authed, setAuthed] = useState(null);
  const [tab, setTab] = useState('stories');
  const [toast, setToast] = useState('');

  const [stories, setStories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState(null);

  const [newStory, setNewStory] = useState({ url: '', title: '', pinned: false });
  const [newProject, setNewProject] = useState({
    title: '', status: 'Ongoing', size: '', location: 'Sri Ganganagar, Rajasthan',
    description: '', features: '', lat: '29.9227', lng: '73.878', tone: 'forest', featured: false,
  });

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const loadAll = useCallback(async () => {
    const [s, p, set] = await Promise.all([api.get('/api/stories'), api.get('/api/projects'), api.get('/api/settings')]);
    setStories(s.stories || []);
    setProjects(p.projects || []);
    setSettings(set.settings || {});
  }, []);

  useEffect(() => {
    api.get('/api/auth').then((d) => {
      if (d.ok) {
        setAuthed(true);
        loadAll();
      } else {
        router.replace('/admin/login');
      }
    });
  }, [router, loadAll]);

  if (authed === null) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-ink text-cream">
        <p className="animate-pulse text-[13px] tracking-[0.3em] uppercase">Checking access…</p>
      </div>
    );
  }

  /* ---------- Stories actions ---------- */
  const addStory = async (e) => {
    e.preventDefault();
    if (!newStory.url) return;
    await api.send('/api/stories', 'POST', newStory);
    setNewStory({ url: '', title: '', pinned: false });
    flash('Story add ho gayi!');
    loadAll();
  };
  const deleteStory = async (id) => {
    await api.send('/api/stories', 'DELETE', { id });
    flash('Story delete ho gayi.');
    loadAll();
  };

  /* ---------- Projects actions ---------- */
  const addProject = async (e) => {
    e.preventDefault();
    if (!newProject.title) return;
    await api.send('/api/projects', 'POST', newProject);
    setNewProject({ title: '', status: 'Ongoing', size: '', location: 'Sri Ganganagar, Rajasthan', description: '', features: '', lat: '29.9227', lng: '73.878', tone: 'forest', featured: false });
    flash('Project add ho gaya!');
    loadAll();
  };
  const deleteProject = async (id) => {
    await api.send('/api/projects', 'DELETE', { id });
    flash('Project delete ho gaya.');
    loadAll();
  };

  /* ---------- Settings actions ---------- */
  const saveSettings = async (e) => {
    e.preventDefault();
    await api.send('/api/settings', 'PUT', settings);
    flash('Settings save ho gayi!');
    loadAll();
  };
  const logout = async () => {
    await api.send('/api/auth', 'DELETE', {});
    router.replace('/admin/login');
  };

  return (
    <div className="min-h-[100svh] bg-[#f0e9d8] pb-24 pt-28">
      {/* Top bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-3">
            <LogoMark size={40} />
            <div>
              <p className="font-display text-[15px] font-semibold leading-tight">Admin Panel</p>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.24em] text-brass">Ridhi Sidhi Properties & Builders</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <a href="/" target="_blank" className="btn border border-ink/12 px-4 py-2 text-[11.5px] font-bold text-ink hover:border-brass">
              Website Dekhein ↗
            </a>
            <button onClick={logout} className="btn bg-ink px-4 py-2 text-[11.5px] font-bold text-cream">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative rounded-full px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.14em] transition-all ${
                tab === t.id ? 'bg-ink text-cream shadow-soft' : 'border border-ink/12 bg-white/60 text-ink/70 hover:border-brass/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="mt-5 rounded-2xl border border-forest/25 bg-forest/12 px-5 py-3 text-[13px] font-bold text-forest"
            >
              ✓ {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= STORIES TAB ================= */}
        {tab === 'stories' && (
          <div className="mt-8 space-y-8">
            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Nayi Story / Reel Add Karein</h2>
              <p className="mt-1.5 text-[12.5px] text-ink/60">
                YouTube ya Instagram ka link paste karein — website par turant dikhne lagegi.
              </p>
              <form onSubmit={addStory} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field
                    label="Video / Reel Link"
                    value={newStory.url}
                    onChange={(v) => setNewStory({ ...newStory, url: v })}
                    placeholder="https://www.youtube.com/watch?v=... ya https://www.instagram.com/reel/..."
                  />
                </div>
                <Field
                  label="Title"
                  value={newStory.title}
                  onChange={(v) => setNewStory({ ...newStory, title: v })}
                  placeholder="Jaise: Site progress — Week 12"
                />
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/12 bg-white/70 px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={newStory.pinned}
                    onChange={(e) => setNewStory({ ...newStory, pinned: e.target.checked })}
                    className="h-[18px] w-[18px] accent-[#B98B4B]"
                  />
                  <span className="text-[12.5px] font-semibold text-ink/80">Top par pin karein</span>
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-primary w-full sm:w-auto">+ Story Add Karein</button>
                </div>
              </form>
            </div>

            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Current Stories ({stories.length})</h2>
              <div className="mt-6 space-y-3">
                {stories.length === 0 && <p className="text-[13px] text-ink/55">Abhi koi story nahi hai — upar se add karein.</p>}
                {stories.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/60 px-5 py-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white ${s.platform === 'youtube' ? 'bg-[#ff2d2d]' : 'bg-[#c13584]'}`}>
                          {s.platform || 'other'}
                        </span>
                        {s.pinned && <span className="rounded-full bg-brass/25 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-brass">Pinned</span>}
                      </div>
                      <p className="mt-1.5 truncate text-[13px] font-semibold text-ink">{s.title}</p>
                      <p className="mt-0.5 truncate text-[11px] text-ink/50">{s.url}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-[11.5px] font-bold text-ink/55">♥ {s.likes || 0}</span>
                      <button onClick={() => deleteStory(s.id)} className="rounded-full border border-clay/35 px-3.5 py-1.5 text-[11px] font-bold text-clay transition-colors hover:bg-clay/10">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PROJECTS TAB ================= */}
        {tab === 'projects' && (
          <div className="mt-8 space-y-8">
            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Naya Project Add Karein</h2>
              <form onSubmit={addProject} className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Project Title" value={newProject.title} onChange={(v) => setNewProject({ ...newProject, title: v })} placeholder="Stone Farmhouse" />
                <Field label="Status" value={newProject.status} onChange={(v) => setNewProject({ ...newProject, status: v })} placeholder="Coming Soon / Ongoing / Plots Available" />
                <Field label="Size" value={newProject.size} onChange={(v) => setNewProject({ ...newProject, size: v })} placeholder="40 x 125 sq. yard" />
                <Field label="Location" value={newProject.location} onChange={(v) => setNewProject({ ...newProject, location: v })} placeholder="Sri Ganganagar, Rajasthan" />
                <div className="sm:col-span-2">
                  <Field label="Description" value={newProject.description} onChange={(v) => setNewProject({ ...newProject, description: v })} placeholder="Project ki details…" area />
                </div>
                <Field label="Features (comma separated)" value={newProject.features} onChange={(v) => setNewProject({ ...newProject, features: v })} placeholder="Pool, Garden, Parking" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Latitude" value={newProject.lat} onChange={(v) => setNewProject({ ...newProject, lat: v })} placeholder="29.9227" />
                  <Field label="Longitude" value={newProject.lng} onChange={(v) => setNewProject({ ...newProject, lng: v })} placeholder="73.878" />
                </div>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/12 bg-white/70 px-4 py-3.5">
                  <input type="checkbox" checked={newProject.featured} onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })} className="h-[18px] w-[18px] accent-[#B98B4B]" />
                  <span className="text-[12.5px] font-semibold text-ink/80">Featured project</span>
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-primary w-full sm:w-auto">+ Project Add Karein</button>
                </div>
              </form>
            </div>

            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Current Projects ({projects.length})</h2>
              <div className="mt-6 space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/60 px-5 py-4">
                    <div>
                      <p className="text-[13.5px] font-semibold text-ink">
                        {p.title} {p.featured && <span className="ml-2 rounded-full bg-brass/25 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-brass">Featured</span>}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink/55">{p.status} · {p.size} · {p.location}</p>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="shrink-0 rounded-full border border-clay/35 px-3.5 py-1.5 text-[11px] font-bold text-clay transition-colors hover:bg-clay/10">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= SETTINGS TAB ================= */}
        {tab === 'settings' && settings && (
          <form onSubmit={saveSettings} className="mt-8 space-y-8">
            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Contact & Firm Settings</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Firm Name" value={settings.firmName || ''} onChange={(v) => setSettings({ ...settings, firmName: v })} />
                <Field label="Email (mail button)" value={settings.email || ''} onChange={(v) => setSettings({ ...settings, email: v })} />
                <Field label="WhatsApp Primary" value={settings.whatsappPrimary || ''} onChange={(v) => setSettings({ ...settings, whatsappPrimary: v })} />
                <Field label="WhatsApp Secondary" value={settings.whatsappSecondary || ''} onChange={(v) => setSettings({ ...settings, whatsappSecondary: v })} />
                <Field label="Phone — Sudhir" value={settings.phoneSudhir || ''} onChange={(v) => setSettings({ ...settings, phoneSudhir: v })} />
                <Field label="Phone — Kuldeep" value={settings.phoneKuldeep || ''} onChange={(v) => setSettings({ ...settings, phoneKuldeep: v })} />
                <Field label="GSTIN" value={settings.gstin || ''} onChange={(v) => setSettings({ ...settings, gstin: v })} />
                <Field label="Download Count (app installs — displayed)" value={String(settings.downloadCount ?? settings.downloadBase ?? '')} onChange={(v) => setSettings({ ...settings, downloadBase: v })} placeholder="1284" />
                <div className="sm:col-span-2">
                  <Field label="Address" value={settings.address || ''} onChange={(v) => setSettings({ ...settings, address: v })} area />
                </div>
              </div>
            </div>

            <div className="card-3d p-8">
              <h2 className="font-display text-[1.4rem] font-semibold">Security</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Naya Admin Password" type="password" value={settings.adminPassword || ''} onChange={(v) => setSettings({ ...settings, adminPassword: v })} placeholder="Naya password" />
              </div>
              <button type="submit" className="btn-primary mt-7">Settings Save Karein</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
