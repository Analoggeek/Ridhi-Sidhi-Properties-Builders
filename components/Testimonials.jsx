'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const ITEMS = [
  {
    name: 'Rakesh Sharma',
    role: 'Homeowner, Sri Ganganagar',
    text: 'The plot registry was completely hassle-free. Kuldeep ji even handled the bank work — we visited the office just once.',
    initials: 'RS',
  },
  {
    name: 'Meena Verma',
    role: 'Investor, Pari Chowk',
    text: 'We thought dealers only push you here and there — that was not the case. They showed us options and the decision was ours. The loan was approved quickly too.',
    initials: 'MV',
  },
  {
    name: 'Anil Bishnoi',
    role: 'Plot Owner, Enclave Phase 1',
    text: 'The house was completed on time and exactly the material we decided was used. Sudhir ji sent photos from the site every week.',
    initials: 'AB',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#efe6d2] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Client Reviews"
          title="What our clients say"
        />

        <div className="relative mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 34, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -28, rotateX: -6 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel p-7 sm:p-12"
            >
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" className="text-brass">
                <path d="M10 8v6a4 4 0 0 1-4 4H5a1 1 0 0 1 0-2h1a2 2 0 0 0 2-2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2zm10 0v6a4 4 0 0 1-4 4h-1a1 1 0 0 1 0-2h1a2 2 0 0 0 2-2h-3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2z" fill="currentColor"/>
              </svg>
              <div className="flex items-center gap-1.5" aria-label="Rated by clients">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={19} className="fill-brass text-brass" strokeWidth={1.5} />
                ))}
                <span className="ml-2.5 text-[13px] font-bold uppercase tracking-[0.18em] text-brassDeep">Client stories</span>
              </div>
              <p className="mt-5 font-display text-[1.4rem] font-medium leading-[1.5] text-ink sm:mt-6 sm:text-[1.9rem] sm:leading-[1.45]">
                "{ITEMS[idx].text}"
              </p>
              <div className="mt-9 flex items-center gap-4">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-ink font-display text-[15px] font-semibold text-brassLight">
                  {ITEMS[idx].initials}
                </div>
                <div>
                  <p className="text-[16.5px] font-bold text-ink">{ITEMS[idx].name}</p>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-brass">{ITEMS[idx].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots + arrows */}
          <div className="mt-9 flex items-center justify-center gap-3">
            <button
              onClick={() => setIdx((idx - 1 + ITEMS.length) % ITEMS.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-all hover:-translate-x-1 hover:border-brass hover:text-brass"
              aria-label="Previous"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            {ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === idx ? 'w-9 bg-brass' : 'w-2.5 bg-ink/20 hover:bg-ink/40'}`}
              />
            ))}
            <button
              onClick={() => setIdx((idx + 1) % ITEMS.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-all hover:translate-x-1 hover:border-brass hover:text-brass"
              aria-label="Next"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
