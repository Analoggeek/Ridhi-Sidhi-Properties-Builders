'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, ShieldCheck, PhoneCall } from 'lucide-react';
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
   Pool/farmhouse details appear only in the FINAL phase. */
const PHASES = [
  {
    at: 0,
    step: 'Intro',
    kicker: 'Sri Ganganagar · Rajasthan',
    q: 'EST. SRI GANGANAGAR',
    title: ['Plots, Loans & Homes —', 'all under one roof.'],
    body: 'Plot purchase & registry, loan assistance and turnkey construction — with Sri Ganganagar’s own trusted firm.',
    intro: true,
  },
  {
    at: 0.38,
    step: 'Foundation',
    kicker: 'Stone Farmhouse · Under Construction',
    q: 'Q2 2025',
    title: ['Built from the ground up —', 'with certified materials.'],
    body: 'UltraTech cement, Tata Steel, Astral pipes and Jaquar fittings — only branded material goes into your home.',
  },
  {
    at: 0.62,
    step: 'Structure',
    kicker: 'Quality Construction',
    q: 'Q3 2025',
    title: ['Supervised daily,', 'delivered on time.'],
    body: 'Our own team checks every stage — foundation, structure, plumbing and finishing. Weekly updates on your phone.',
  },
  {
    at: 0.84,
    step: 'Farmhouse',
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

const TRUST = [
  { Icon: BadgeCheck, label: 'Verified Plots & Registry' },
  { Icon: ShieldCheck, label: 'Loan Assistance' },
  { Icon: PhoneCall, label: 'Free Site Visits' },
];

export default function Hero() {
  const videoRef = useRef(null);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [videoOk, setVideoOk] = useState(true);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReduced(true);
      return;
    }

    if (reduced) return;

    let raf;
    const tick = () => {
      const v = videoRef.current;
      if (v && Number.isFinite(v.duration) && v.duration > 0) {
        const progress = Math.min(1, Math.max(0, v.currentTime / v.duration));
        heroProgress.current = progress;

        let idx = 0;
        for (let i = 0; i < PHASES.length; i++) if (progress >= PHASES[i].at) idx = i;
        setPhase((p) => (p === idx ? p : idx));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  /* Click a progress segment -> jump the film to that phase. */
  const seekToPhase = (i) => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return;
    v.currentTime = Math.min(v.duration - 0.05, Math.max(0, PHASES[i].at * v.duration + (i === 0 ? 0 : 0.02)));
    heroProgress.current = v.currentTime / v.duration;
    if (v.paused) v.play().catch(() => {});
  };

  const current = PHASES[phase];

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#14100c] text-cream" aria-label="Hero">
      {/* base layer — visible while the film loads / if it can't play */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241c11] via-[#1a140d] to-[#14100c]">
        <div className="absolute inset-0 bg-blueprint opacity-50" />
      </div>

      {/* soft brass glow behind the desktop film panel */}
      <div className="pointer-events-none absolute right-[4%] top-1/2 hidden h-[560px] w-[560px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(226,196,124,0.16),transparent)] blur-2xl lg:block" />

      {/* mobile legibility gradient (full-bleed film) */}
      <div className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-t from-ink/85 via-ink/30 to-ink/25 lg:hidden" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-44 bg-gradient-to-t from-ink/60 to-transparent lg:hidden" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-5 pb-32 pt-28 sm:px-8 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:justify-normal lg:gap-14 lg:pb-24 lg:pt-32 xl:gap-20">
        {/* ---------- LEFT : copy ---------- */}
        <div className="relative z-20 max-w-[640px] lg:max-w-none">
          <div className="lg:max-w-[620px]">
            {/* animated phase block — reserved height on desktop keeps the
                progress bar & trust row perfectly still between phases */}
            <div className="lg:min-h-[408px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -26, filter: 'blur(8px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                    <span className="h-px w-10 bg-brassLight sm:w-14" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-brassLight sm:text-xs lg:text-[13px] lg:tracking-[0.34em]">
                      {current.kicker}
                    </p>
                    {!current.intro && (
                      <span className="hidden rounded-full border border-brassLight/40 bg-brassLight/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.22em] text-brassLight sm:inline-block">
                        {current.q}
                      </span>
                    )}
                  </div>

                  {current.intro ? (
                    <h1 className="mt-5 font-display text-[clamp(2.55rem,6.2vw,5.35rem)] font-semibold leading-[1.02] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)] lg:mt-6">
                      {current.title[0]}
                      <span className="mt-1 block text-gradient-brass">{current.title[1]}</span>
                    </h1>
                  ) : (
                    <h2 className="mt-5 font-display text-[clamp(2.55rem,6.2vw,5.35rem)] font-semibold leading-[1.02] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)] lg:mt-6">
                      {current.title[0]}
                      <span className={`mt-1 block ${phase === PHASES.length - 1 ? 'text-brassLight' : 'text-gradient-brass'}`}>
                        {current.title[1]}
                      </span>
                    </h2>
                  )}

                  <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-cream/90 sm:text-[18px] lg:mt-6 lg:text-[19px] lg:leading-[1.65]">
                    {current.body}
                  </p>

                  {(current.intro || current.cta) && (
                    <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-10">
                      <MagneticButton as={Link} href="/contact" className="btn-brass !px-8 !py-4 text-[15px] lg:!px-10 lg:!py-[1.1rem] lg:text-base">
                        Book Free Site Visit
                      </MagneticButton>
                      <MagneticButton as={Link} href="/projects" className="btn glass !px-8 !py-4 text-[15px] font-semibold text-cream hover:bg-white/20 lg:!px-10 lg:!py-[1.1rem] lg:text-base">
                        Explore Projects
                      </MagneticButton>
                    </div>
                  )}

                  {current.specs && (
                    <div className="mt-8 hidden max-w-xl grid-cols-2 gap-3 sm:grid sm:grid-cols-4 lg:mt-9">
                      {SPECS.map((s) => (
                        <div key={s.k} className="rounded-2xl border border-cream/20 bg-ink/30 px-4 py-3.5 backdrop-blur-md">
                          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream/60">{s.k}</p>
                          <p className="mt-1 text-[17px] font-bold text-cream">{s.v}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* phase progress — click to jump the film */}
            <div className="mt-9 flex max-w-xl items-start gap-2.5 lg:mt-4" role="tablist" aria-label="Hero film chapters">
              {PHASES.map((p, i) => (
                <button
                  key={p.step}
                  type="button"
                  role="tab"
                  aria-selected={phase === i}
                  aria-label={`Chapter: ${p.step}`}
                  onClick={() => seekToPhase(i)}
                  className="group flex-1 cursor-pointer text-left"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/20">
                    <span
                      className={`block h-full rounded-full transition-all duration-700 ease-out ${i === phase ? 'bg-brassLight' : 'bg-white/35 group-hover:bg-white/60'}`}
                      style={{ width: i <= phase ? '100%' : '0%' }}
                    />
                  </span>
                  <span className={`mt-2 hidden font-mono text-[9.5px] uppercase tracking-[0.24em] transition-colors sm:block ${i === phase ? 'text-brassLight' : 'text-cream/50 group-hover:text-cream/80'}`}>
                    {p.step}
                  </span>
                </button>
              ))}
            </div>

            {/* trust row — always visible, anchors the left column on desktop */}
            <div className="mt-8 hidden max-w-xl flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 sm:flex lg:mt-9">
              {TRUST.map(({ Icon, label }) => (
                <span key={label} className="flex items-center gap-2.5">
                  <Icon size={18} className="shrink-0 text-brassLight" strokeWidth={2.1} />
                  <span className="text-[13.5px] font-semibold text-cream/90 lg:text-[14.5px]">{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- RIGHT : film panel ----------
            Mobile: absolute full-bleed behind the copy.
            Desktop: a true grid cell — height-driven 9:16 panel, aligned
            to the same max-w-7xl container as the copy, so gutters match
            at every laptop / monitor width. */}
        <div className="pointer-events-none absolute inset-0 lg:pointer-events-auto lg:relative lg:inset-auto lg:mx-auto lg:aspect-[9/16] lg:h-[min(78svh,720px)] lg:min-h-[540px] lg:w-auto lg:justify-self-center xl:justify-self-end">
          {/* offset brass frame (desktop) */}
          <div aria-hidden="true" className="absolute inset-0 hidden translate-x-4 translate-y-4 rounded-[1.9rem] border border-brass/35 lg:block" />
          {videoOk && (
            <ErrorBoundary fallback={HeroFallback}>
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover lg:relative lg:rounded-[1.75rem] lg:ring-1 lg:ring-cream/25 lg:shadow-[0_50px_120px_-30px_rgba(0,0,0,0.7)]"
                src="/hero.mp4"
                autoPlay={!reduced}
                loop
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
          {/* panel-bottom legibility for the HUD timeline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent lg:rounded-b-[1.75rem]" />
          <HeroHUD />
        </div>
      </div>
    </section>
  );
}
