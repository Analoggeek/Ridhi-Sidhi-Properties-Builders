'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const FAQS = [
  {
    q: 'How do I book a free site visit?',
    a: 'Call or WhatsApp us on +91 74540 77778, or use the contact page. We schedule the visit at your convenience and show you the plot or project on-site — completely free, with no obligation to buy.',
  },
  {
    q: 'Can you help with a plot or home loan?',
    a: 'Yes. We assist with documentation, bank paperwork and follow-ups from application to disbursement, so your loan process moves smoothly alongside the purchase or construction.',
  },
  {
    q: 'What documents are needed for plot registry?',
    a: 'Generally your ID proof, PAN, photographs and payment documents are required. Our team verifies the title papers beforehand and guides you through every step of the registry so nothing is missed.',
  },
  {
    q: 'Which materials do you use in construction?',
    a: 'Only certified brands — UltraTech cement, Tata Steel, Astral and Finolex pipes, Jaquar fittings. The brand list is agreed with you before work begins, and material bills are shared for full transparency.',
  },
  {
    q: 'Do you build turnkey homes outside Sri Ganganagar?',
    a: 'Our projects and site supervision are centred on Sri Ganganagar and nearby areas. Talk to us about your plot — we will honestly tell you if we can take it up, with a clear timeline and estimate.',
  },
];

function FaqItem({ item, open, onToggle, index }) {
  return (
    <div className={`rounded-[22px] border bg-white transition-colors duration-300 ${open ? 'border-brass/50 shadow-brass' : 'border-ink/10 shadow-soft'}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
      >
        <span className="flex items-baseline gap-3.5">
          <span className={`hidden font-mono text-[12px] font-semibold tracking-widest sm:block ${open ? 'text-brassDeep' : 'text-ink/30'}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-[17px] font-semibold leading-snug tracking-tight text-ink sm:text-[19px]">{item.q}</span>
        </span>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${open ? 'rotate-180 border-brass bg-brass text-white' : 'border-ink/15 text-ink/60'}`}>
          <ChevronDown size={17} strokeWidth={2.4} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-ink-3 sm:px-7 sm:pb-7 sm:pl-[4.25rem] sm:text-[15.5px]">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="relative overflow-hidden bg-cream px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute inset-0 bg-blueprint opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Common Questions"
          title="Before you visit, a few answers"
          sub="Straight answers about site visits, loans, registry and construction — anything else, call us."
        />
        <div className="mt-10 space-y-3.5 sm:mt-12 sm:space-y-4">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06}>
              <FaqItem item={item} index={i} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
