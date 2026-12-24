'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

/* ============================================================
   Reel-style story feed
   - vertical scroll-snap: scroll = next story comes up and plays
   - YouTube videos autoplay (muted) when they snap into view
   - every story has: Like button + Chat button (opens WhatsApp)
   ============================================================ */

const WA_DEFAULT = '7454077778';

function HeartIcon({ filled }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function Player({ story, active }) {
  const isYT = story.platform === 'youtube' && story.videoId;
  const isIG = story.platform === 'instagram' && story.videoId;

  if (isYT) {
    return (
      <div className={`relative w-full overflow-hidden bg-black ${isIG ? '' : 'aspect-video'}`}>
        {active ? (
          <iframe
            key={story.id}
            src={`https://www.youtube-nocookie.com/embed/${story.videoId}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
            title={story.title}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 text-white backdrop-blur">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z" /></svg>
            </span>
          </div>
        )}
      </div>
    );
  }

  if (isIG) {
    return (
      <div className="relative mx-auto w-full max-w-[420px] overflow-hidden bg-black" style={{ aspectRatio: '4 / 5' }}>
        {active ? (
          <iframe
            key={story.id}
            src={`https://www.instagram.com/reel/${story.videoId}/embed/`}
            title={story.title}
            className="absolute inset-0 h-full w-full border-0"
            scrolling="no"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 text-white backdrop-blur">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z" /></svg>
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full bg-ink aspect-video">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-cream">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 backdrop-blur">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z" /></svg>
        </span>
        <a href={story.url} target="_blank" rel="noopener noreferrer" className="text-[12px] font-bold uppercase tracking-[0.24em] text-brassLight underline underline-offset-4">
          Open video
        </a>
      </div>
    </div>
  );
}

function StoryCard({ story, active, liked, delta = 0, onLike, whatsapp }) {
  const waText = encodeURIComponent(
    `Hello! I have a question about this story: "${story.title}"\n${story.url}`
  );

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-soft">
        <Player story={story} active={active} />

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white ${
                story.platform === 'youtube' ? 'bg-[#ff2d2d]' : story.platform === 'instagram' ? 'bg-[#c13584]' : 'bg-ink-3'
              }`}
            >
              {story.platform || 'video'}
            </span>
            {story.category && (
              <span className="rounded-full bg-brass/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-brassDeep">
                {story.category}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">
            {story.title}
          </h3>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onLike(story)}
              aria-label="Like this story"
              className={`flex items-center gap-2 rounded-full border px-4.5 py-2.5 text-[12.5px] font-bold transition-all active:scale-95 ${
                liked
                  ? 'border-clay/40 bg-clay/12 text-clay'
                  : 'border-ink/12 bg-white text-ink-2 hover:border-clay/45 hover:text-clay'
              }`}
              style={{ paddingLeft: 18, paddingRight: 18 }}
            >
              <HeartIcon filled={liked} />
              <span className="tabular-nums">{Math.max(0, (story.likes || 0) + delta)}</span>
            </button>

            <a
              href={`https://wa.me/91${whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat about this story on WhatsApp"
              className="flex items-center gap-2 rounded-full border border-[#25D366]/45 bg-[#25D366]/12 px-4.5 py-2.5 text-[12.5px] font-bold text-[#128C4B] transition-all hover:bg-[#25D366]/20 active:scale-95"
              style={{ paddingLeft: 18, paddingRight: 18 }}
            >
              <ChatIcon />
              Chat
            </a>

            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-ink/12 px-4.5 py-2.5 text-[12.5px] font-bold text-ink-2 transition-colors hover:border-brass hover:text-brassDeep"
              style={{ paddingLeft: 18, paddingRight: 18 }}
            >
              Open Original
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoriesFeed() {
  const [stories, setStories] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [whatsapp, setWhatsapp] = useState(WA_DEFAULT);
  const [likes, setLikes] = useState({});
  const [deltas, setDeltas] = useState({});
  const containerRef = useRef(null);
  const itemRefs = useRef([]);

  const load = useCallback(() => {
    fetch('/api/stories')
      .then((r) => r.json())
      .then((d) => {
        const list = (d.stories || []);
        list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
        setStories(list);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    load();
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => d?.settings?.whatsappPrimary && setWhatsapp(d.settings.whatsappPrimary))
      .catch(() => {});
  }, [load]);

  /* restore like state from this device */
  useEffect(() => {
    try {
      const map = {};
      stories.forEach((s) => {
        if (localStorage.getItem(`rsp_liked_${s.id}`)) map[s.id] = true;
      });
      setLikes(map);
    } catch {
      /* private mode */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stories.length]);

  /* track which story is snapped into view -> that one plays */
  useEffect(() => {
    if (!stories.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.55) {
            const idx = Number(e.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { root: containerRef.current, threshold: [0.55] }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [stories.length]);

  const onLike = async (story) => {
    const already = !!likes[story.id];
    // one like per device; tapping again removes it
    setLikes((m) => ({ ...m, [story.id]: !already }));
    setDeltas((m) => ({ ...m, [story.id]: (m[story.id] || 0) + (already ? -1 : 1) }));
    try {
      if (already) localStorage.removeItem(`rsp_liked_${story.id}`);
      else localStorage.setItem(`rsp_liked_${story.id}`, '1');
    } catch {
      /* private mode */
    }
    fetch('/api/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'like', id: story.id, delta: already ? -1 : 1 }),
    }).catch(() => {});
  };

  if (!loaded) {
    // skeleton while the feed loads — no blank flash
    return (
      <div className="mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-[26px] border border-ink/10 bg-white">
          <div className="relative aspect-video w-full animate-pulse bg-ink/10">
            <div className="absolute inset-0 bg-gradient-to-br from-cream-2/80 to-transparent" />
          </div>
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-3 w-24 animate-pulse rounded-full bg-ink/15" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-ink/15" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-ink/10" />
          </div>
        </div>
      </div>
    );
  }

  if (loaded && stories.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-gradient-to-b from-cream-2 to-cream px-8 py-12 text-center sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brass/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-forest/10 blur-2xl" />

          <div className="relative">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-brass/30 bg-brass/12 text-brass">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3V9z" /></svg>
            </div>
            <p className="mt-7 text-[10.5px] font-bold uppercase tracking-[0.34em] text-brass">Weekly Site Updates</p>
            <h3 className="mt-3 font-display text-[1.65rem] font-semibold leading-tight text-ink sm:text-3xl">
              Site stories in preparation
            </h3>
            <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-ink/68">
              Real site reels, weekly construction updates and project walkthroughs are being
              prepared by the team. They will appear right here — no searching.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`https://wa.me/91${whatsapp}?text=${encodeURIComponent('Hello! How do I get weekly site updates from Ridhi Sidhi Properties & Builders?')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brass !px-6 !py-3 text-[13px]"
              >
                Get Updates on WhatsApp
              </a>
              <Link
                href="/projects"
                className="btn-ghost !px-6 !py-3 text-[13px]"
              >
                See Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* reel feed — scroll for the next story */}
      <div
        ref={containerRef}
        className="snap-y snap-mandatory overflow-y-auto rounded-[28px] bg-cream-2 pb-2"
        style={{ height: 'min(78svh, 760px)', scrollPaddingTop: 8 }}
      >
        {stories.map((s, i) => (
          <div
            key={s.id}
            data-idx={i}
            ref={(el) => (itemRefs.current[i] = el)}
            className="flex h-full snap-start items-center justify-center px-2 py-3 sm:px-4"
          >
            <StoryCard
              story={s}
              active={i === activeIdx}
              liked={!!likes[s.id]}
              delta={deltas[s.id] || 0}
              onLike={onLike}
              whatsapp={whatsapp}
            />
          </div>
        ))}
      </div>

      {/* scroll hint */}
      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-ink-3">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
        Scroll for the next story
      </div>
    </div>
  );
}
