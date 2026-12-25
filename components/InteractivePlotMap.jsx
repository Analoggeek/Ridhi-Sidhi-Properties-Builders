'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { findPlot, searchPlots, QUICK_JUMPS } from '@/lib/plotCatalog';
import NativePlotMap from './NativePlotMap';

/* ============================================================
   Platinum Plot Map — native drawn SVG map (Projects section ke andar)
   - Vector (viewBox) zoom/pan: har zoom par ekdum clear, smooth.
     Pan/zoom seedha SVG viewBox par lagta hai (React re-render nahi),
     isliye drag bilkul smooth chalta hai.
   - Plot search: number likho -> map seedha us plot par fly karta hai.
   - Construction plots: 🔨 hammer SVG ke andar (crisp), click = videos.
   ============================================================ */

function youtubeId(url = '') {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0];
    if (u.pathname.includes('/shorts/')) return u.pathname.split('/shorts/')[1].split('/')[0];
    if (u.pathname.includes('/embed/')) return u.pathname.split('/embed/')[1].split('/')[0];
    if (u.searchParams.get('v')) return u.searchParams.get('v');
  } catch { /* ignore */ }
  return null;
}
function instagramId(url = '') {
  try {
    const u = new URL(url);
    if (u.pathname.includes('/reel/')) return u.pathname.split('/reel/')[1].split('/')[0];
    if (u.pathname.includes('/p/')) return u.pathname.split('/p/')[1].split('/')[0];
  } catch { /* ignore */ }
  return null;
}

function PlotVideo({ url, title }) {
  const yt = youtubeId(url);
  const ig = instagramId(url);
  if (yt) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          key={yt}
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1`}
          title={title || 'Plot video'}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  if (ig) {
    return (
      <div className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '4 / 5' }}>
        <iframe
          key={ig}
          src={`https://www.instagram.com/reel/${ig}/embed/`}
          title={title || 'Plot reel'}
          className="absolute inset-0 h-full w-full border-0"
          scrolling="no"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-ink/12 bg-white/70 px-4 py-3.5 text-[13px] font-bold text-ink hover:border-brass">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff2d2d] text-white">▶</span>
      <span className="min-w-0 truncate">{title || 'Construction video dekho'}</span>
    </a>
  );
}

const FULL_VIEW = { x: 0, y: 0, w: 1000, h: 1500 };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function rectForConstruction(cp, catalog) {
  if (catalog) return { x: catalog.x, y: catalog.y, w: catalog.w, h: catalog.h };
  return { x: cp.x, y: cp.y, w: cp.w, h: cp.h };
}

export default function InteractivePlotMap({ initialPlots = [], whatsapp = '7454077778' }) {
  const wrapRef = useRef(null);
  const viewRef = useRef({ ...FULL_VIEW });
  const rafRef = useRef(0);
  const commitRafRef = useRef(0);
  const dragRef = useRef({ pointers: new Map(), lastX: 0, lastY: 0, moved: false, pinchDist: 0 });

  const [plots, setPlots] = useState(initialPlots || []);
  const [viewW, setViewW] = useState(1000);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [selected, setSelected] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    fetch('/api/construction-plots')
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d.constructionPlots)) setPlots(d.constructionPlots); })
      .catch(() => {});
  }, []);

  /* ---------- viewBox zoom/pan (vector — hamesha clear + smooth) ---------- */
  const clampView = useCallback((v) => {
    const w = Math.min(1000, Math.max(34, v.w));
    const h = w * 1.5;
    return {
      w,
      h,
      x: Math.min(Math.max(v.x, 0), 1000 - w),
      y: Math.min(Math.max(v.y, 0), 1500 - h),
    };
  }, []);

  const applyView = useCallback((v) => {
    const c = clampView(v);
    viewRef.current = c;
    const svg = wrapRef.current?.querySelector('svg');
    if (svg) svg.setAttribute('viewBox', `${c.x} ${c.y} ${c.w} ${c.h}`);
    return c;
  }, [clampView]);

  const scheduleCommit = useCallback(() => {
    if (commitRafRef.current) return;
    commitRafRef.current = requestAnimationFrame(() => {
      commitRafRef.current = 0;
      setViewW(viewRef.current.w);
    });
  }, []);

  const animateTo = useCallback((targetRaw, dur = 650) => {
    const target = clampView(targetRaw);
    const start = { ...viewRef.current };
    cancelAnimationFrame(rafRef.current);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = easeInOut(k);
      applyView({
        x: start.x + (target.x - start.x) * e,
        y: start.y + (target.y - start.y) * e,
        w: start.w + (target.w - start.w) * e,
      });
      if (k < 1) rafRef.current = requestAnimationFrame(step);
      else setViewW(viewRef.current.w);
    };
    rafRef.current = requestAnimationFrame(step);
  }, [applyView, clampView]);

  const screenToSvg = useCallback((clientX, clientY) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    const v = viewRef.current;
    if (!rect) return { x: v.x + v.w / 2, y: v.y + v.h / 2 };
    return {
      x: v.x + ((clientX - rect.left) / rect.width) * v.w,
      y: v.y + ((clientY - rect.top) / rect.height) * v.h,
    };
  }, []);

  const zoomAtPoint = useCallback((factor, svgPoint) => {
    const v = viewRef.current;
    const nw = Math.min(1000, Math.max(34, v.w * factor));
    const rx = (svgPoint.x - v.x) / v.w;
    const ry = (svgPoint.y - v.y) / v.h;
    applyView({ x: svgPoint.x - rx * nw, y: svgPoint.y - ry * nw * 1.5, w: nw });
    scheduleCommit();
  }, [applyView, scheduleCommit]);

  const flyToRect = useCallback((rect) => {
    if (!rect) return;
    const rx = rect.x * 10;
    const ry = rect.y * 15;
    const rw = Math.max(rect.w * 10, 18);
    const rh = Math.max(rect.h * 15, 14);
    const targetW = Math.min(1000, Math.max(rw * 1.18, rh * 1.5 * 1.18, 130));
    animateTo({
      x: rx + rw / 2 - targetW / 2,
      y: ry + rh / 2 - (targetW * 1.5) / 2,
      w: targetW,
    });
  }, [animateTo]);

  /* wheel zoom — passive:false taaki page scroll map par na ho */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      e.preventDefault();
      cancelAnimationFrame(rafRef.current);
      zoomAtPoint(e.deltaY < 0 ? 0.84 : 1.19, screenToSvg(e.clientX, e.clientY));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [screenToSvg, zoomAtPoint]);

  /* ---------- pointer pan / pinch ---------- */
  const onPointerDown = (e) => {
    wrapRef.current?.setPointerCapture?.(e.pointerId);
    dragRef.current.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.moved = false;
    cancelAnimationFrame(rafRef.current);
    if (dragRef.current.pointers.size === 2) {
      const pts = [...dragRef.current.pointers.values()];
      dragRef.current.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
  };
  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d.pointers.has(e.pointerId)) return;
    d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (d.pointers.size === 2) {
      const pts = [...d.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (d.pinchDist > 0 && dist > 0) {
        const mid = screenToSvg((pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2);
        zoomAtPoint(d.pinchDist / dist, mid);
      }
      d.pinchDist = dist;
      d.moved = true;
      return;
    }
    const dx = e.clientX - d.lastX;
    const dy = e.clientY - d.lastY;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 1) d.moved = true;
    if (d.moved) {
      const v = viewRef.current;
      applyView({
        x: v.x - (dx / rect.width) * v.w,
        y: v.y - (dy / rect.height) * v.h,
        w: v.w,
      });
      scheduleCommit();
    }
  };
  const onPointerUp = (e) => {
    dragRef.current.pointers.delete(e.pointerId);
    dragRef.current.pinchDist = 0;
    setViewW(viewRef.current.w);
  };

  /* ---------- URL ?plot= sync + share link ---------- */
  const setPlotParam = useCallback((key) => {
    try {
      const u = new URL(window.location.href);
      if (key) u.searchParams.set('plot', key);
      else u.searchParams.delete('plot');
      window.history.replaceState(null, '', u);
    } catch { /* ignore */ }
  }, []);

  const copyPlotLink = useCallback((key) => {
    const url = `${window.location.origin}/projects?plot=${encodeURIComponent(key)}#platinum-map`;
    const done = () => { setCopiedKey(key); setTimeout(() => setCopiedKey(null), 2400); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done).catch(() => done());
    else done();
  }, []);

  /* ---------- search / selection ---------- */
  const onQuery = (v) => {
    setQuery(v);
    if (!v.trim()) { setSuggestions([]); setShowSug(false); return; }
    setSuggestions(searchPlots(v, 9));
    setShowSug(true);
  };

  const constructionByNumber = useMemo(() => {
    const m = new Map();
    (plots || []).forEach((p) => m.set(String(p.plotNumber || '').toUpperCase().replace(/\s+/g, ''), p));
    return m;
  }, [plots]);

  const selectEntry = useCallback((entry) => {
    if (!entry) return;
    setShowSug(false);
    setQuery(entry.display);
    setPlotParam(entry.type === 'plot' ? entry.key : null);
    const cp = entry.type === 'plot' ? constructionByNumber.get(entry.key) : null;
    if (cp) {
      setSelected({ kind: 'construction', plot: cp, catalog: entry });
      flyToRect(rectForConstruction(cp, entry));
    } else {
      setSelected({ kind: entry.type === 'landmark' ? 'landmark' : 'plot', catalog: entry });
      flyToRect({ x: entry.x, y: entry.y, w: entry.w, h: entry.h });
    }
    document.getElementById('platinum-map-viewer')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [constructionByNumber, flyToRect, setPlotParam]);

  const selectConstruction = useCallback((cp) => {
    const catalog = findPlot(cp.plotNumber);
    setSelected({ kind: 'construction', plot: cp, catalog });
    setQuery(cp.plotNumber);
    setPlotParam(cp.plotNumber);
    flyToRect(rectForConstruction(cp, catalog));
  }, [flyToRect, setPlotParam]);

  const handleCellClick = useCallback((entry) => {
    if (dragRef.current.moved) return;
    setShowSug(false);
    setQuery(entry.display);
    const cp = constructionByNumber.get(entry.key);
    if (cp) setSelected({ kind: 'construction', plot: cp, catalog: entry });
    else setSelected({ kind: 'plot', catalog: entry });
    setPlotParam(entry.key);
  }, [constructionByNumber, setPlotParam]);

  /* Direct link: /projects?plot=X-101 -> map seedha us plot par */
  const deepLinkedRef = useRef(false);
  useEffect(() => {
    if (deepLinkedRef.current) return;
    deepLinkedRef.current = true;
    const q = new URLSearchParams(window.location.search).get('plot');
    if (!q) return;
    const t = setTimeout(() => {
      const hit = findPlot(q);
      if (hit) selectEntry(hit);
      else {
        const key = String(q).toUpperCase().replace(/\s+/g, '');
        const cp = (initialPlots || []).find((x) => String(x.plotNumber || '').toUpperCase() === key);
        if (cp) selectConstruction(cp);
      }
    }, 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submitSearch = () => {
    if (suggestions[0]) { selectEntry(suggestions[0]); return; }
    const found = findPlot(query);
    if (found) selectEntry(found);
  };

  const toggleFullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  };

  const resetView = () => {
    setSelected(null);
    setPlotParam(null);
    animateTo({ ...FULL_VIEW });
  };

  const zoomCenter = (factor) => {
    const v = viewRef.current;
    const cx = v.x + v.w / 2;
    const cy = v.y + v.h / 2;
    const nw = Math.min(1000, Math.max(34, v.w * factor));
    animateTo({ x: cx - nw / 2, y: cy - (nw * 1.5) / 2, w: nw }, 450);
  };

  const waFor = (label) =>
    `https://wa.me/91${whatsapp}?text=${encodeURIComponent(`Hello! Mujhe Ridhi Sidhi Enclave-2 Platinum ke plot ${label} ke baare me jaankari chahiye.`)}`;

  const selectedRectObj = selected?.catalog && selected.kind !== 'construction'
    ? { x: selected.catalog.x, y: selected.catalog.y, w: selected.catalog.w, h: selected.catalog.h, display: selected.catalog.display }
    : null;

  const shareBtnCls = "btn mt-3 w-full border border-brass/45 bg-brass/10 py-3.5 text-[13px] font-bold text-ink hover:bg-brass/20";
  const waBtnCls = "btn mt-5 w-full border border-[#25D366]/50 bg-[#25D366]/12 py-3.5 text-[13.5px] font-bold text-[#128C4B] hover:bg-[#25D366]/20";
  const closeBtn = (
    <button type="button" onClick={() => setSelected(null)} aria-label="Band karo" className="shrink-0 rounded-full border border-ink/12 px-3 py-1.5 text-[12px] font-bold text-ink/60 hover:border-clay hover:text-clay">✕</button>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      {/* ================= LEFT : search + map ================= */}
      <div className="min-w-0">
        <div className="relative z-30">
          <div className="flex overflow-hidden rounded-full border border-ink/15 bg-white shadow-soft focus-within:border-brass">
            <span className="flex items-center pl-5 text-ink/45" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
            </span>
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onFocus={() => suggestions.length && setShowSug(true)}
              onKeyDown={(e) => { if (e.key === 'Enter') submitSearch(); if (e.key === 'Escape') setShowSug(false); }}
              placeholder="Plot number likho — e.g. X-101, M-12, L-5"
              className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-[15px] font-semibold text-ink outline-none placeholder:font-medium placeholder:text-ink/40"
              aria-label="Plot search"
            />
            <button type="button" onClick={submitSearch} className="btn-primary !rounded-none !px-6 !py-3.5 text-[13px]">
              Dikhao
            </button>
          </div>

          <AnimatePresence>
            {showSug && suggestions.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-x-0 top-full z-40 mt-2 max-h-[320px] overflow-auto rounded-3xl border border-ink/10 bg-white p-2 shadow-lift"
              >
                {suggestions.map((s, i) => (
                  <li key={`${s.type}-${s.key}-${i}`}>
                    <button
                      type="button"
                      onClick={() => selectEntry(s)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-brass/10"
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-[14.5px] font-bold text-ink">
                          {s.display}
                          {constructionByNumber.has(String(s.key || '').toUpperCase()) && (
                            <span className="rounded-full bg-[#b45309] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">🔨 Construction</span>
                          )}
                        </span>
                        <span className="block truncate text-[11.5px] text-ink/55">
                          {s.type === 'landmark' ? s.zone : `${s.label} · ${s.size} · ${s.zone}`}
                        </span>
                      </span>
                      <span className="shrink-0 text-brass" aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {QUICK_JUMPS.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => { if (j.id === 'all') resetView(); else { setSelected(null); setPlotParam(null); flyToRect(j); } }}
              className="rounded-full border border-ink/15 bg-white/80 px-3.5 py-1.5 text-[11.5px] font-bold text-ink/75 transition-colors hover:border-brass hover:text-ink"
            >
              {j.label}
            </button>
          ))}
        </div>

        {plots.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#92400e]">🔨 Construction:</span>
            {plots.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectConstruction(p)}
                className={`rounded-full px-3 py-1 text-[12px] font-bold transition-all active:scale-95 ${
                  selected?.kind === 'construction' && selected.plot?.id === p.id
                    ? 'bg-[#b45309] text-white'
                    : 'bg-white text-[#92400e] ring-1 ring-[#b45309]/35 hover:bg-[#b45309]/10'
                }`}
              >
                {p.plotNumber}
              </button>
            ))}
          </div>
        )}

        {/* ===== Map ===== */}
        <div
          id="platinum-map-viewer"
          ref={wrapRef}
          className="relative mx-auto mt-4 aspect-[2/3] w-full max-w-[580px] touch-none select-none overflow-hidden rounded-[24px] border border-ink/15 bg-[#a3a3a3] shadow-lift"
          style={{ cursor: 'grab' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={(e) => {
            const pt = screenToSvg(e.clientX, e.clientY);
            const v = viewRef.current;
            const nw = Math.min(1000, Math.max(34, v.w * 0.55));
            animateTo({ x: pt.x - ((pt.x - v.x) / v.w) * nw, y: pt.y - ((pt.y - v.y) / v.h) * nw * 1.5, w: nw }, 450);
          }}
          onClick={() => setShowSug(false)}
        >
          <NativePlotMap
            selectedKey={selected?.catalog?.key || null}
            constructionPlots={plots}
            selectedRectObj={selectedRectObj}
            onPlotClick={handleCellClick}
          />

          <div className="absolute right-3 top-3 z-40 flex flex-col gap-2" onPointerDown={(e) => e.stopPropagation()}>
            {[
              { label: '+', aria: 'Zoom in', fn: () => zoomCenter(0.65) },
              { label: '−', aria: 'Zoom out', fn: () => zoomCenter(1.55) },
              { label: '⤾', aria: 'Poora map reset', fn: resetView },
              { label: '⛶', aria: 'Fullscreen', fn: toggleFullscreen },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-label={b.aria}
                onClick={b.fn}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[17px] font-bold text-ink shadow-soft ring-1 ring-ink/10 backdrop-blur transition-transform hover:scale-105 active:scale-95"
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-3 left-3 z-40 rounded-full bg-ink/70 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">
            Drag · Pinch / Scroll = Zoom
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 z-40 rounded-full bg-brass px-3 py-1.5 text-[11px] font-bold text-ink shadow">
            {Math.round((1000 / Math.max(viewW, 1)) * 100)}%
          </div>
        </div>

        <p className="mt-3 text-center text-[12px] font-semibold text-ink/60">
          🔨 Hammer = Construction chal raha hai · Cell par click = detail
        </p>
      </div>

      {/* ================= RIGHT : detail panel ================= */}
      <aside className="min-w-0">
        <div className="sticky top-24">
          <AnimatePresence mode="wait">
            {!selected && (
              <motion.div key="empty" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="card-3d p-7">
                <h3 className="font-display text-[1.5rem] font-semibold">Plot dhundho</h3>
                <p className="mt-2 text-[14px] text-ink/65">Plot number likho — map seedha wahin le jayega. Ya map par kisi cell par click karo.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['X-101', 'M-12', 'L-5', 'park'].map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => { setQuery(ex); const hit = ex.includes('-') ? findPlot(ex) : searchPlots(ex, 3)[0]; if (hit) selectEntry(hit); }}
                      className="rounded-full border border-brass/40 bg-brass/10 px-3.5 py-1.5 text-[12px] font-bold text-ink transition-colors hover:bg-brass/20"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
                {plots.length > 0 && (
                  <p className="mt-5 text-[13px] font-semibold text-[#92400e]">
                    🔨 {plots.length} plot par construction chal raha hai — hammer par click karo.
                  </p>
                )}
              </motion.div>
            )}

            {selected?.kind === 'plot' && selected.catalog && (
              <motion.div key={`plot-${selected.catalog.key}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="card-3d p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">📍 Plot</p>
                    <h3 className="mt-2 font-display text-[2rem] font-semibold leading-none">{selected.catalog.display}</h3>
                    <p className="mt-2 text-[12.5px] font-semibold text-ink/60">{selected.catalog.label} · {selected.catalog.zone}</p>
                  </div>
                  {closeBtn}
                </div>
                <dl className="mt-5 space-y-2.5 text-[13.5px]">
                  {[
                    ['Plot size', selected.catalog.sizeDetail ? `${selected.catalog.size} (${selected.catalog.sizeDetail})` : selected.catalog.size],
                    ['Road', selected.catalog.road],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-dashed border-ink/10 pb-2.5">
                      <dt className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-ink/50">{k}</dt>
                      <dd className="text-right font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href={waFor(selected.catalog.display)} target="_blank" rel="noopener noreferrer" className={waBtnCls}>
                  WhatsApp par poochho
                </a>
                <button type="button" onClick={() => copyPlotLink(selected.catalog.key)} className={shareBtnCls}>
                  {copiedKey === selected.catalog.key ? '✓ Link copy ho gaya!' : '🔗 Is plot ka link bhejo'}
                </button>
              </motion.div>
            )}

            {selected?.kind === 'landmark' && selected.catalog && (
              <motion.div key={`lm-${selected.catalog.key}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="card-3d p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[1.6rem] font-semibold leading-tight">{selected.catalog.display}</h3>
                  {closeBtn}
                </div>
                <p className="mt-3 text-[14px] text-ink/65">{selected.catalog.zone}</p>
              </motion.div>
            )}

            {selected?.kind === 'construction' && selected.plot && (
              <motion.div key={`cp-${selected.plot.id}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="card-3d overflow-hidden">
                <div className="border-b border-ink/10 bg-[#b45309]/10 p-7 pb-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#b45309]">🔨 Construction</p>
                      <h3 className="mt-2 font-display text-[2rem] font-semibold leading-none">{selected.plot.plotNumber}</h3>
                      <p className="mt-2 text-[13px] font-semibold text-ink/65">{selected.plot.title}</p>
                    </div>
                    {closeBtn}
                  </div>
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">
                      <span>{selected.plot.status || 'Under Construction'}</span>
                      <span className="text-[#b45309]">{Math.round(selected.plot.progress || 0)}%</span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, Math.max(0, selected.plot.progress || 0))}%` }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#d97706] to-[#f59e0b]"
                      />
                    </div>
                  </div>
                  {selected.catalog && (
                    <p className="mt-4 text-[12.5px] font-semibold text-ink/60">
                      {selected.catalog.label} · Size {selected.catalog.size} ({selected.catalog.sizeDetail})
                    </p>
                  )}
                  {!selected.catalog && selected.plot.size && (
                    <p className="mt-4 text-[12.5px] font-semibold text-ink/60">Size: {selected.plot.size}</p>
                  )}
                  {selected.plot.note && <p className="mt-3 text-[13.5px] text-ink/70">{selected.plot.note}</p>}
                </div>

                <div className="space-y-4 p-7 pt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ink/50">🎬 Videos</p>
                  {(selected.plot.videos || []).length > 0 ? (
                    selected.plot.videos.map((v, i) => <PlotVideo key={`${v}-${i}`} url={v} title={`${selected.plot.plotNumber} — video ${i + 1}`} />)
                  ) : (
                    <p className="text-[13px] text-ink/55">Is plot ki video abhi add nahi hui.</p>
                  )}
                  <a href={waFor(selected.plot.plotNumber)} target="_blank" rel="noopener noreferrer" className={waBtnCls}>
                    WhatsApp par poochho
                  </a>
                  <button type="button" onClick={() => copyPlotLink(selected.plot.plotNumber)} className={shareBtnCls}>
                    {copiedKey === selected.plot.plotNumber ? '✓ Link copy ho gaya!' : '🔗 Is plot ka link bhejo'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}
