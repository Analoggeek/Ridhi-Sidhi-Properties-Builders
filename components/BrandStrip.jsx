'use client';

import { useState } from 'react';
import { Reveal, Marquee } from './Reveal';

const BRANDS = [
  {
    name: 'UltraTech Cement',
    tag: 'Cement',
    logo: '/brands/ultratech.png',
    color: '#0F4C81',
    desc: "India's #1 cement — strength that lasts for years.",
  },
  {
    name: 'Tata Steel',
    tag: 'Steel',
    logo: '/brands/tatasteel.png',
    color: '#1B4F9C',
    desc: 'Tata Tiscon — TMT steel you can trust.',
  },
  {
    name: 'Astral Pipes',
    tag: 'Pipes',
    logo: '/brands/astral.png',
    color: '#E32229',
    desc: 'CPVC & UPVC plumbing solutions.',
  },
  {
    name: 'Jaquar',
    tag: 'Bathware',
    logo: '/brands/jaquar.png',
    color: '#B08D2F',
    desc: 'Premium bath & sanitaryware.',
  },
  {
    name: 'Finolex Pipes',
    tag: 'Pipes',
    logo: '/brands/finolex.png',
    color: '#ED1C24',
    desc: 'Quality pipes — decades of trust.',
  },
];

function BrandCard({ b }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <div className="card-3d group flex min-w-[240px] shrink-0 flex-col items-center overflow-hidden p-7 text-center">
      <div className="flex h-20 w-full items-center justify-center rounded-2xl border border-ink/8 bg-gradient-to-b from-white to-cream px-4">
        {imgOk ? (
          <img
            src={b.logo}
            alt={`${b.name} logo`}
            className="max-h-14 w-auto max-w-[150px] object-contain transition-transform duration-500 group-hover:scale-110"
            onError={() => setImgOk(false)}
            loading="lazy"
          />
        ) : (
          <span
            className="font-display text-[1.35rem] font-semibold tracking-tight transition-transform duration-500 group-hover:scale-110"
            style={{ color: b.color }}
          >
            {b.name}
          </span>
        )}
      </div>
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.28em] text-brass">{b.tag}</p>
      <p className="mt-1.5 text-[13px] font-semibold text-ink">{b.name}</p>
      <p className="mt-1.5 text-[12px] leading-relaxed text-ink/58">{b.desc}</p>
    </div>
  );
}

export default function BrandStrip() {
  return (
    <section className="relative overflow-hidden bg-cream px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Materials We Trust</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Only <span className="text-brass">trusted brands</span> — zero compromise
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink/68">
              Every brick, every steel bar, every pipe — from certified brands. Because your home is not built just for today, it is built for generations.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 space-y-6">
        <Marquee speed={46}>
          {BRANDS.map((b) => (
            <BrandCard key={b.name} b={b} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
