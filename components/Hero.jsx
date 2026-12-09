'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import ErrorBoundary from './ErrorBoundary';
import { MagneticButton } from './Reveal';
import { heroProgress, heroDrag } from '@/lib/heroScroll';

const Hero3D = dynamic(() => import('./Hero3D'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-[#f5e3bd] via-[#e8d3a8] to-[#8fae72]" />
  ),
});

/* Static fallback if WebGL/3D fails */
const HeroFallback = (
  <div className="absolute inset-0 bg-gradient-to-b from-[#f5e3bd] via-[#e0c894] to-[#7da062]">
    <div className="absolute inset-0 bg-blueprint opacity-60" />
  </div>
);

/* ---- Phase copy — swaps as the 3D camera travels (scroll film) ---- */
const PHASES = [
  {
    at: 0,
    kicker: 'Sri Ganganagar · Rajasthan',
    title: ['Plot, Loan, Ghar —', 'sab kuch ek jagah.'],
    accent: 1,
    body: 'Plot purchase & registry, loan assistance aur turnkey construction — Sri Ganganagar ki apni firm ke saath.',
    intro: true,
  },
  {
    at: 0.3,
    kicker: 'Stone Farmhouse · Phase 1',
    title: ['Private Pool', '& Landscaped Garden'],
    accent: 1,
    body: 'Shanti bhari greenery, private swimming pool aur pool deck — sheher ki bheed se door.',
  },
  {
    at: 0.56,
    kicker: 'Stone Farmhouse · Phase 2',
    title: ['Covered Parking', '· Stone Elevation'],
    accent: 1,
    body: 'Signature stone finish, covered parking aur wide driveway — har detail soch samajh kar.',
  },
  {
    at: 0.82,
    kicker: 'Booking Interest Open',
    title: ['40 × 125', 'Coming Soon'],
    accent: 0,
    body: 'Site visit free hai. Faisla aapka. Abhi WhatsApp par baat karein.',
    cta: true,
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
  const railDotRef = useRef(null);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(false);

  /* ---- master rAF: smooth scroll progress -> 3D camera + HUD ---- */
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
        smooth = lerp(smooth, raw, 0.085); // buttery, matches Lenis feel
        if (Math.abs(smooth - raw) < 0.0005) smooth = raw;
        heroProgress.current = smooth;

        // phase index (setState only on change)
        let idx = 0;
        for (let i = 0; i < PHASES.length; i++) if (smooth >= PHASES[i].at) idx = i;
        setPhase((p) => (p === idx ? p : idx));

        // rail marker — direct DOM write, zero re-render
        if (railDotRef.current) {
          railDotRef.current.style.top = `${(smooth * 100).toFixed(2)}%`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* drag drift back toward 0 when idle */
  useEffect(() => {
    const id = setInterval(() => {
      if (!heroDrag.active) heroDrag.az *= 0.97;
    }, 40);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={secRef} className="relative bg-[#e9d3a7]" style={{ height: reduced ? '100svh' : '340vh' }}>
      {/* sticky film viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <ErrorBoundary fallback={HeroFallback}>
          <Hero3D />
        </ErrorBoundary>

        {/* readability scrims */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/5 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-cream/70 via-cream/20 to-transparent" />

        {/* ===== Phase HUD (copy swaps with scroll) ===== */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 pt-28 lg:justify-center lg:pb-24 lg:pt-24">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -26, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-ink/35 px-4 py-2 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute h-full w-full animate-pulseDot rounded-full bg-brassLight" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-cream/95">
                    {PHASES[phase].kicker}
                  </span>
                </div>

                {PHASES[phase].intro ? (
                  <h1 className="mt-5 font-display text-[clamp(2.15rem, 6.5vw, 5.2rem)] font-semibold leading-[0.99] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)]">
                    {PHASES[phase].title[0]}
                    <span className="mt-1 block text-gradient-brass">{PHASES[phase].title[1]}</span>
                  </h1>
                ) : (
                  <h2 className="mt-5 font-display text-[clamp(2rem, 5.5vw, 4.4rem)] font-semibold leading-[1.0] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)]">
                    {PHASES[phase].title[0]}
                    <span className={`mt-1 block ${PHASES[phase].accent ? 'text-gradient-brass' : 'text-brassLight'}`}>
                      {PHASES[phase].title[1]}
                    </span>
                  </h2>
                )}

                <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-cream/90 sm:text-[17px]">
                  {PHASES[phase].body}
                </p>

                {(PHASES[phase].intro || PHASES[phase].cta) && (
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton as={Link} href="/contact" className="btn-brass !px-8 !py-4 text-[15px]">
                      Book Free Site Visit
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </MagneticButton>
                    <MagneticButton as={Link} href="/projects" className="btn border border-cream/35 bg-cream/10 px-8 py-4 text-[15px] font-semibold text-cream backdrop-blur-md hover:bg-cream/20">
                      Explore Projects
                    </MagneticButton>
                  </div>
                )}

                {PHASES[phase].intro && (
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

        {/* ===== Progress rail (altimeter style) ===== */}
        <div className="absolute right-6 top-1/2 z-10 hidden h-[46%] -translate-y-1/2 lg:block">
          <div className="relative h-full w-[2px] rounded-full bg-cream/25">
            <div
              ref={railDotRef}
              className="absolute -left-[5px] h-3 w-3 rounded-full border-2 border-cream bg-brass shadow-brass transition-none"
              style={{ top: '0%' }}
            />
            {PHASES.map((p, i) => (
              <div
                key={i}
                className="absolute -right-1 flex -translate-y-1/2 items-center gap-2"
                style={{ top: `${p.at * 100}%` }}
              >
                <span className={`h-px w-3 ${phase >= i ? 'bg-brass' : 'bg-cream/30'}`} />
                <span className={`text-[9px] font-bold uppercase tracking-[0.22em] ${phase >= i ? 'text-brassLight' : 'text-cream/45'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 rotate-90 whitespace-nowrap text-center text-[9px] font-bold uppercase tracking-[0.42em] text-cream/60">
            Scroll Film
          </p>
        </div>

        {/* Drag hint + scroll hint */}
        <div className="pointer-events-none absolute bottom-32 right-6 hidden lg:block">
          <div className="flex items-center gap-2 rounded-full border border-cream/25 bg-ink/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/85 backdrop-blur-md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3" />
            </svg>
            Drag to rotate
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cream/75">Scroll</span>
            <div className="h-11 w-[26px] rounded-full border-2 border-cream/35 p-1">
              <motion.div
                animate={{ y: [0, 18, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-brass"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
