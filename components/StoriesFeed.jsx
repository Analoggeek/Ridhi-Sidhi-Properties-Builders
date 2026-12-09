'use client';

import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function parseUrl(url = '') {
  try {
    const u = new URL(url);
    const host = u.hostname.replace('www.', '');
    let id = null;
    let platform = host.includes('youtu') ? 'youtube' : host.includes('instagram') ? 'instagram' : 'other';

    if (host.includes('youtu.be')) id = u.pathname.slice(1).split('/')[0];
    else if (u.pathname.includes('/shorts/')) id = u.pathname.split('/shorts/')[1].split('/')[0].split('?')[0];
    else if (u.pathname.includes('/embed/')) id = u.pathname.split('/embed/')[1].split('/')[0].split('?')[0];
    else if (u.pathname.includes('/reel/')) id = u.pathname.split('/reel/')[1].split('/')[0];
    else if (u.pathname.includes('/p/')) id = u.pathname.split('/p/')[1].split('/')[0];
    else if (u.searchParams.get('v')) id = u.searchParams.get('v');

    return { platform, id };
  } catch {
    return { platform: 'other', id: null };
  }
}

function thumbFor(story) {
  const { platform, id } = parseUrl(story.url);
  if (platform === 'youtube' && id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  return null;
}

function embedSrc(story) {
  const { platform, id } = parseUrl(story.url);
  if (platform === 'youtube' && id) {
    return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1&playsinline=1`;
  }
  if (platform === 'instagram' && id) {
    return `https://www.instagram.com/reel/${id}/embed/?autoplay=1`;
  }
  return null;
}

const likedKey = (id) => `rsp_liked_${id}`;

function PlatformBadge({ platform }) {
  const isYt = platform === 'youtube';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white ${isYt ? 'bg-[#ff2d2d]/90' : 'bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045]/90'}`}>
      {isYt ? (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
      ) : (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>
      )}
      {isYt ? 'YouTube' : 'Instagram'}
    </span>
  );
}

function StoryCard({ story, index, onOpen, onLike, liked, likes, onShare, shared }) {
  const thumb = thumbFor(story);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="reel-card border border-ink/10 shadow-soft transition-shadow duration-500 group-hover:shadow-lift">
        {/* Media */}
        <button onClick={() => onOpen(story)} className="absolute inset-0 z-0 block h-full w-full" aria-label={`Play ${story.title}`}>
          {thumb ? (
            <img src={thumb} alt={story.title} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2b2030] via-[#3a2430] to-[#1d1620]">
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="rgba(247,242,232,0.5)" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="rgba(247,242,232,0.5)"/></svg>
              <p className="mt-3 px-6 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/60">Instagram Reel</p>
            </div>
          )}
        </button>

        {/* Gradient + play button */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <button
          onClick={() => onOpen(story)}
          className="absolute inset-0 z-10 flex items-center justify-center"
          aria-label="Play"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13l11-6.5-11-6.5z" /></svg>
          </span>
        </button>

        {/* Top badge */}
        <div className="pointer-events-none absolute left-3 top-3 z-20">
          <PlatformBadge platform={story.platform || parseUrl(story.url).platform} />
        </div>

        {/* Bottom info */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-4">
          <p className="line-clamp-2 pr-12 text-[13px] font-semibold leading-snug text-white drop-shadow">{story.title}</p>
          <div className="mt-2.5 flex items-center gap-2.5">
            {/* LIKE */}
            <button
              onClick={(e) => { e.stopPropagation(); onLike(story.id); }}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all ${
                liked ? 'border-[#ff4d6d] bg-[#ff4d6d]/25 text-white' : 'border-white/25 bg-white/10 text-white hover:border-white/50'
              }`}
              aria-label="Like"
            >
              <svg className={liked ? 'heart-pop' : ''} width="15" height="15" viewBox="0 0 24 24" fill={liked ? '#ff4d6d' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7.5-4.6-10-9.3C.6 8.4 2.6 4.5 6.3 4.5c2.2 0 3.8 1.2 4.7 2.7.9-1.5 2.5-2.7 4.7-2.7 3.7 0 5.7 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/>
              </svg>
              <span className="text-[11.5px] font-bold tabular-nums">{likes}</span>
            </button>

            {/* SHARE */}
            <button
              onClick={(e) => { e.stopPropagation(); onShare(story); }}
              className="flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-white backdrop-blur-md transition-all hover:border-white/50"
              aria-label="Share"
            >
              {shared ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8ce99a" strokeWidth="2.6" strokeLinecap="round"><path d="m5 13 4 4L19 7"/></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.7 7.4-4.3M8.3 13.3l7.4 4.3"/>
                </svg>
              )}
              <span className="text-[11.5px] font-bold">{shared ? 'Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-1 px-1 text-[12px] font-medium text-ink/55">{story.title}</p>
    </motion.div>
  );
}

export default function StoriesFeed() {
  const [stories, setStories] = useState(null);
  const [openStory, setOpenStory] = useState(null);
  const [likedMap, setLikedMap] = useState({});
  const [likes, setLikes] = useState({});
  const [sharedId, setSharedId] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('/api/stories')
      .then((r) => r.json())
      .then((d) => {
        const list = d.stories || [];
        setStories(list);
        const lm = {};
        const likesInit = {};
        list.forEach((s) => {
          try {
            lm[s.id] = localStorage.getItem(likedKey(s.id)) === '1';
          } catch {
            lm[s.id] = false;
          }
          likesInit[s.id] = s.likes || 0;
        });
        setLikedMap(lm);
        setLikes(likesInit);
      })
      .catch(() => setStories([]));
  }, []);

  const onLike = useCallback((id) => {
    const nowLiked = !likedMap[id];
    setLikedMap((m) => ({ ...m, [id]: nowLiked }));
    setLikes((l) => ({ ...l, [id]: Math.max(0, (l[id] || 0) + (nowLiked ? 1 : -1)) }));
    try {
      if (nowLiked) localStorage.setItem(likedKey(id), '1');
      else localStorage.removeItem(likedKey(id));
    } catch {}
    fetch('/api/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'like', id, delta: nowLiked ? 1 : -1 }),
    }).catch(() => {});
  }, [likedMap]);

  const onShare = useCallback((story) => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/stories?s=${story.id}` : '';
    if (navigator.share) {
      navigator.share({ title: story.title, url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(story.url).then(() => {
        setSharedId(story.id);
        setTimeout(() => setSharedId(null), 1800);
      }).catch(() => {});
    }
  }, []);

  // ESC to close modal
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpenStory(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visible = (stories || []).filter((s) => {
    if (filter === 'all') return true;
    return (s.platform || parseUrl(s.url).platform) === filter;
  });

  return (
    <>
      {/* Filters */}
      <div className="mb-9 flex flex-wrap items-center justify-center gap-2.5">
        {[
          { id: 'all', label: 'Sabhi' },
          { id: 'youtube', label: 'YouTube' },
          { id: 'instagram', label: 'Instagram' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.16em] transition-all ${
              filter === f.id
                ? 'bg-ink text-cream shadow-soft'
                : 'border border-ink/12 bg-white/50 text-ink/65 hover:border-brass/50 hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {stories === null && (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="reel-card animate-pulse border border-ink/8 bg-ink/[0.06]" />
          ))}
        </div>
      )}

      {/* Empty */}
      {stories !== null && visible.length === 0 && (
        <div className="card-3d mx-auto max-w-lg p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brass/15 text-brass">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9z"/></svg>
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold">Abhi koi story nahi hai</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink/62">
            Admin panel se YouTube / Instagram ka link paste karein — turant yahan dikhne lagegi.
          </p>
        </div>
      )}

      {/* Grid */}
      {visible.length > 0 && (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((s, i) => (
            <StoryCard
              key={s.id}
              story={s}
              index={i}
              onOpen={setOpenStory}
              onLike={onLike}
              liked={!!likedMap[s.id]}
              likes={likes[s.id] ?? s.likes ?? 0}
              onShare={onShare}
              shared={sharedId === s.id}
            />
          ))}
        </div>
      )}

      {/* Player modal */}
      <AnimatePresence>
        {openStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
            onClick={() => setOpenStory(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 34, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 24, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/12 bg-ink2 shadow-lift"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <PlatformBadge platform={openStory.platform || parseUrl(openStory.url).platform} />
                  <p className="line-clamp-1 text-[13.5px] font-semibold text-cream">{openStory.title}</p>
                </div>
                <button
                  onClick={() => setOpenStory(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-white/40 hover:text-cream"
                  aria-label="Close"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
                </button>
              </div>

              {/* Player */}
              <div className="relative bg-black" style={{ aspectRatio: '16 / 9' }}>
                {embedSrc(openStory) ? (
                  <iframe
                    key={openStory.id}
                    src={embedSrc(openStory)}
                    title={openStory.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                    <p className="text-[14px] text-cream/70">Ye link embedded playback support nahi karta.</p>
                    <a href={openStory.url} target="_blank" rel="noopener noreferrer" className="btn-brass">
                      Original Link Par Dekhein
                    </a>
                  </div>
                )}
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <button
                  onClick={() => onLike(openStory.id)}
                  className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-[12.5px] font-bold transition-all ${
                    likedMap[openStory.id]
                      ? 'border-[#ff4d6d] bg-[#ff4d6d]/20 text-white'
                      : 'border-white/15 text-cream/80 hover:border-white/40'
                  }`}
                >
                  <svg className={likedMap[openStory.id] ? 'heart-pop' : ''} width="17" height="17" viewBox="0 0 24 24" fill={likedMap[openStory.id] ? '#ff4d6d' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7.5-4.6-10-9.3C.6 8.4 2.6 4.5 6.3 4.5c2.2 0 3.8 1.2 4.7 2.7.9-1.5 2.5-2.7 4.7-2.7 3.7 0 5.7 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/>
                  </svg>
                  {likedMap[openStory.id] ? 'Liked' : 'Like'} · <span className="tabular-nums">{likes[openStory.id] ?? 0}</span>
                </button>
                <a
                  href={openStory.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/15 px-5 py-2.5 text-[12px] font-bold text-cream/80 hover:border-white/40"
                >
                  Original par kholein ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
