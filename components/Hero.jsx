'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import ErrorBoundary from './ErrorBoundary';
import { MagneticButton } from './Reveal';
import HeroHUD from './HeroHUD';
import { heroProgress } from '@/lib/heroScroll';

const HeroFallback = (
  <div className="absolute inset-0 bg-gradient-to-b from-[#241c11] via-[#1a140d] to-[#14100c]">
    <div className="absolute inset-0 bg-blueprint opacity-50" />
  </div>
);

/* Phase copy — swaps as the hero film progresses.
   Pool/farmhouse details appear only in the FINAL phase (scroll near the end). */
const PHASES = [
  {
    at: 0,
    kicker: 'Sri Ganganagar · Rajasthan',
    q: 'EST. SRI GANGANAGAR',
    title: ['Plots, Loans & Homes —', 'all under one roof.'],
    body: 'Plot purchase & registry, loan assistance and turnkey construction — with Sri Ganganagar’s own trusted firm.',
    intro: true,
  },
  {
    at: 0.38,
    kicker: 'Stone Farmhouse · Under Construction',
    q: 'Q2 2025',
    title: ['Built from the ground up —', 'with certified materials.'],
    body: 'UltraTech cement, Tata Steel, Astral pipes and Jaquar fittings — only branded material goes into your home.',
  },
  {
    at: 0.62,
    kicker: 'Quality Construction',
    q: 'Q3 2025',
    title: ['Supervised daily,', 'delivered on time.'],
    body: 'Our own team checks every stage — foundation, structure, plumbing and finishing. Weekly updates on your phone.',
  },
  {
    at: 0.84,
    kicker: 'Stone Farmhouse · Coming Soon',
    q: 'Q1 2026',
    title: ['Private Pool. Garden.', '40 × 125.'],
    body: 'Peaceful greenery, swimming pool, covered parking and signature stone elevation. Site visits are free — the decision is yours.',
    cta: true,
    specs: true,
  },
];

const SPECS = [
  { k: 'Plot Size', v: '40 × 125' },
  { k: 'Pool', v: 'Private' },
  { k: 'Garden', v: 'Landscaped' },
  { k: 'Parking', v: 'Covered' },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

export default function Hero() {
  const secRef = useRef(null);
  const videoRef = useRef(null);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [videoOk, setVideoOk] = useState(true);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReduced(true);
      return;
    }

    let raf;
    let smooth = 0;
    const tick = () => {
      const sec = secRef.current;
      if (sec) {
        const rect = sec.getBoundingClientRect();
        const total = sec.offsetHeight - window.innerHeight;
        const raw = clamp(-rect.top / Math.max(1, total));
        smooth = lerp(smooth, raw, 0.085);
        if (Math.abs(smooth - raw) < 0.0005) smooth = raw;
        heroProgress.current = smooth;

        /* scroll-scrubbed video: map hero progress → video time */
        const v = videoRef.current;
        if (v && v.readyState >= 1 && Number.isFinite(v.duration) && v.duration > 0) {
          const target = smooth * v.duration;
          if (Math.abs(v.currentTime - target) > 0.03) {
            try {
              v.currentTime = target;
            } catch {
              /* seeking not ready yet — next frame will retry */
            }
          }
        }

        let idx = 0;
        for (let i = 0; i < PHASES.length; i++) if (smooth >= PHASES[i].at) idx = i;
        setPhase((p) => (p === idx ? p : idx));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={secRef} className="relative bg-[#14100c]" style={{ height: reduced ? '100svh' : '340vh' }}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* base layer — visible while the video loads / if it can't play */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#241c11] via-[#1a140d] to-[#14100c]">
          <div className="absolute inset-0 bg-blueprint opacity-50" />
        </div>

        {/* soft brass glow behind the desktop video panel */}
        <div className="pointer-events-none absolute inset-y-0 right-[-10%] hidden w-[60%] bg-[radial-gradient(closest-side,rgba(226,196,124,0.13),transparent)] blur-2xl lg:block" />

        {/* scroll-scrubbed hero film — full-bleed on mobile (portrait video fills it),
            centred portrait panel on desktop */}
        {videoOk && (
          <ErrorBoundary fallback={HeroFallback}>
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover lg:inset-y-9 lg:left-auto lg:right-10 lg:h-auto lg:w-auto lg:aspect-[9/16] lg:max-h-[calc(100svh-4.5rem)] lg:rounded-[1.75rem] lg:ring-1 lg:ring-cream/20 lg:shadow-[0_40px_110px_-30px_rgba(0,0,0,0.65)] xl:right-14"
              src="/hero.mp4"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              onError={() => setVideoOk(false)}
              aria-hidden="true"
              tabIndex={-1}
            />
          </ErrorBoundary>
        )}

        {/* legibility overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent lg:from-[#16120d] lg:via-[#16120d]/55 lg:to-transparent lg:opacity-90" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-cream/70 via-cream/20 to-transparent lg:from-[#16120d]/80 lg:via-[#16120d]/30 lg:to-transparent" />

        <HeroHUD />

        {/* Phase HUD */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-36 pt-28 sm:pb-28 lg:justify-center lg:pb-24 lg:pt-24">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -26, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.38em] text-brassLight sm:text-[11px]">
                  {PHASES[phase].q || PHASES[phase].kicker}
                </p>

                {PHASES[phase].intro ? (
                  <h1 className="mt-5 font-display text-[clamp(2.15rem, 6.5vw, 5.2rem)] font-semibold leading-[0.99] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)]">
                    {PHASES[phase].title[0]}
                    <span className="mt-1 block text-gradient-brass">{PHASES[phase].title[1]}</span>
                  </h1>
                ) : (
                  <h2 className="mt-5 font-display text-[clamp(2rem, 5.5vw, 4.4rem)] font-semibold leading-[1.0] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)]">
                    {PHASES[phase].title[0]}
                    <span className={`mt-1 block ${phase === PHASES.length - 1 ? 'text-brassLight' : 'text-gradient-brass'}`}>
                      {PHASES[phase].title[1]}
                    </span>
                  </h2>
                )}

                <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-cream/90 sm:text-[17px]">
                  {PHASES[phase].body}
                </p>

                {(PHASES[phase].intro || PHASES[phase].cta) && (
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton as={Link} href="/contact" className="btn-brass !px-6 !py-3.5 text-[13.5px] sm:!px-8 sm:!py-4 sm:text-[15px]">
                      Book Free Site Visit
                    </MagneticButton>
                    <MagneticButton as={Link} href="/projects" className="btn glass px-6 py-3.5 text-[13.5px] font-semibold text-cream hover:bg-white/20 sm:px-8 sm:py-4 sm:text-[15px]">
                      Explore Projects
                    </MagneticButton>
                  </div>
                )}

                {PHASES[phase].specs && (
                  <div className="mt-7 hidden max-w-lg grid-cols-2 gap-3 sm:grid sm:grid-cols-4">
                    {SPECS.map((s) => (
                      <div key={s.k} className="rounded-2xl border border-cream/20 bg-ink/30 px-4 py-3 backdrop-blur-md">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-cream/60">{s.k}</p>
                        <p className="mt-1 text-[15px] font-bold text-cream">{s.v}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
