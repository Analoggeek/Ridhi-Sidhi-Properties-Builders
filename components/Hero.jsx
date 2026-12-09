'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import ErrorBoundary from './ErrorBoundary';
import { MagneticButton } from './Reveal';

const Hero3D = dynamic(() => import('./Hero3D'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-[#f5e3bd] via-[#e8d3a8] to-[#8fae72]" />
  ),
});

/* Static fallback if WebGL/3D fails — hero always looks intentional */
const HeroFallback = (
  <div className="absolute inset-0 bg-gradient-to-b from-[#f5e3bd] via-[#e0c894] to-[#7da062]">
    <div className="absolute inset-0 bg-blueprint opacity-60" />
    <div className="absolute bottom-24 right-[8%] hidden w-[46%] max-w-lg lg:block">
      <svg viewBox="0 0 400 260" className="w-full opacity-70">
        <g stroke="#24402F" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M40 200h320" />
          <path d="M90 200v-70l60-46 60 46v70" />
          <path d="M130 200v-38h40v38" />
          <rect x="240" y="140" width="70" height="60" rx="4" />
          <circle cx="335" cy="180" r="14" />
        </g>
      </svg>
    </div>
  </div>
);

const SPECS = [
  { k: 'Plot Size', v: '40 × 125' },
  { k: 'Pool', v: 'Private' },
  { k: 'Garden', v: 'Landscaped' },
  { k: 'Parking', v: 'Covered' },
];

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#e9d3a7]">
      {/* 3D canvas (with static fallback if WebGL unavailable) */}
      <ErrorBoundary fallback={HeroFallback}>
        <Hero3D />
      </ErrorBoundary>

      {/* Warm gradient scrims for readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/10 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-cream via-cream/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-28 pt-32 lg:justify-center lg:pb-36 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-ink/35 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-pulseDot rounded-full bg-brassLight" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-cream/95">
              Stone Farmhouse · Coming Soon
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem, 7vw, 5.4rem)] font-semibold leading-[0.98] tracking-tight text-cream drop-shadow-[0_10px_35px_rgba(20,17,13,0.45)]">
            Plot, Loan, Ghar —
            <span className="mt-1 block text-gradient-brass">sab kuch ek jagah.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-cream/90 sm:text-[17.5px]">
            Plot purchase & registry, loan assistance aur turnkey construction —
            <strong className="text-brassLight"> Sri Ganganagar</strong> ki apni firm ke saath.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton as={Link} href="/contact" className="btn-brass !px-8 !py-4 text-[15px]">
              Book Free Site Visit
              <svg className="h-4.5 w-4.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </MagneticButton>
            <MagneticButton as={Link} href="/projects" className="btn border border-cream/35 bg-cream/10 px-8 py-4 text-[15px] font-semibold text-cream backdrop-blur-md hover:bg-cream/20">
              Explore Projects
            </MagneticButton>
          </div>

          {/* Spec strip */}
          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            {SPECS.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.7 }}
                className="rounded-2xl border border-cream/20 bg-ink/30 px-4 py-3 backdrop-blur-md"
              >
                <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-cream/60">{s.k}</p>
                <p className="mt-1 text-[15px] font-bold text-cream">{s.v}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Drag hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="pointer-events-none absolute bottom-32 right-6 hidden lg:block"
      >
        <div className="flex items-center gap-2 rounded-full border border-cream/25 bg-ink/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/85 backdrop-blur-md">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3" />
          </svg>
          Drag to rotate
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 lg:bottom-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-ink/55">Scroll</span>
          <div className="h-11 w-[26px] rounded-full border-2 border-ink/25 p-1">
            <motion.div
              animate={{ y: [0, 18, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 rounded-full bg-brass"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
