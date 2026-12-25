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
    <div className="card-3d group flex min-w-[186px] shrink-0 flex-col items-center overflow-hidden p-4 text-center sm:min-w-[240px] sm:p-7">
      <div className="flex h-14 w-full items-center justify-center rounded-2xl border border-ink/8 bg-gradient-to-b from-white to-cream px-3 sm:h-20 sm:px-4">
        {imgOk ? (
          <img
            src={b.logo}
            alt={`${b.name} logo`}
            className="max-h-10 w-auto max-w-[110px] object-contain transition-transform duration-500 group-hover:scale-110 sm:max-h-14 sm:max-w-[150px]"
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
      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.24em] text-brass sm:mt-4 sm:text-[10.5px]">{b.tag}</p>
      <p className="mt-1 text-[13px] font-semibold text-ink sm:mt-1.5 sm:text-[14.5px]">{b.name}</p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/58 sm:mt-2 sm:text-[13px]">{b.desc}</p>
    </div>
  );
}

export default function BrandStrip() {
  return (
    <section className="relative overflow-hidden bg-cream px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Materials We Trust</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[2rem] font-semibold leading-[1.08] sm:text-[2.7rem] lg:text-[3.3rem]">
              Only <span className="text-brass">trusted brands</span> — zero compromise
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/68 sm:mt-5 sm:text-base lg:text-[17px] lg:leading-[1.7]">
              Every brick, every steel bar, every pipe — from certified brands. Because your home is not built just for today, it is built for generations.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 space-y-6 sm:mt-12">
        <Marquee speed={46}>
          {BRANDS.map((b) => (
            <BrandCard key={b.name} b={b} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
