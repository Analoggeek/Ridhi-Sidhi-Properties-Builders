'use client';

/* Elevara-style construction HUD over the hero film:
   left height-ruler with moving marker + dashed line,
   giant serif LEVEL counter, right-side stat ledger,
   bottom milestone timeline, "scroll to build" hint.
   Reads the shared heroProgress ref via rAF — zero re-renders. */

import { useEffect, useRef } from 'react';
import { heroProgress } from '@/lib/heroScroll';

const MAX_H = 10.6; // farmhouse height in metres (G+1 + roof)

const MILESTONES = [
  { q: "Q1 ’25", label: 'GROUND' },
  { q: "Q2 ’25", label: 'FOUNDATION' },
  { q: "Q3 ’25", label: 'STRUCTURE' },
  { q: "Q4 ’25", label: 'FINISH' },
  { q: "Q1 ’26", label: 'LANDSCAPE' },
  { q: "Q2 ’26", label: 'HANDOVER' },
];

export default function HeroHUD() {
  const markerRef = useRef(null);
  const dashRef = useRef(null);
  const heightRef = useRef(null);
  const topTagRef = useRef(null);
  const lvlRef = useRef(null);
  const bricksRef = useRef(null);
  const cementRef = useRef(null);
  const steelRef = useRef(null);
  const itemsRef = useRef([]);
  const rafRef = useRef(0);

  useEffect(() => {
    let last = -1;
    const tick = () => {
      const p = heroProgress.current || 0;
      if (Math.abs(p - last) > 0.0004) {
        last = p;
        const h = p * MAX_H;
        const top = (1 - p) * 100;
        if (markerRef.current) markerRef.current.style.top = `${top.toFixed(2)}%`;
        if (dashRef.current) dashRef.current.style.top = `${top.toFixed(2)}%`;
        if (heightRef.current) heightRef.current.textContent = `${h.toFixed(1)} M`;
        if (topTagRef.current) topTagRef.current.textContent = `G+1 · ${h.toFixed(1)} M`;
        if (lvlRef.current) lvlRef.current.textContent = String(p < 0.28 ? 0 : p < 0.5 ? 1 : 2);
        if (bricksRef.current) bricksRef.current.textContent = Math.round(64200 * p).toLocaleString('en-IN');
        if (cementRef.current) cementRef.current.textContent = (148 * p).toFixed(1);
        if (steelRef.current) steelRef.current.textContent = (9.4 * p).toFixed(2);
        const mi = Math.min(MILESTONES.length - 1, Math.floor(p * MILESTONES.length));
        itemsRef.current.forEach((el, i) => {
          if (!el) return;
          el.classList.toggle('is-on', i <= mi);
          el.classList.toggle('is-now', i === mi);
        });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none">
      {/* ---- Left height ruler (desktop) ---- */}
      <div className="absolute left-3 top-16 bottom-28 hidden w-20 sm:block lg:hidden lg:left-6">
        <div className="relative h-full">
          <div className="absolute left-2 top-0 h-full w-px bg-cream/35" />
          {[10, 8, 6, 4, 2, 0].map((m, i) => (
            <div key={m} className="absolute left-2 flex items-center gap-2" style={{ top: `${(i / 5) * 100}%` }}>
              <div className={`h-px ${m % 4 === 0 ? 'w-4 bg-cream/55' : 'w-2.5 bg-cream/35'}`} />
              <span className="-translate-y-1/2 font-mono text-[8.5px] tracking-[0.18em] text-cream/60">{m}</span>
            </div>
          ))}
          {/* moving marker + dashed line */}
          <div ref={markerRef} className="absolute left-0 w-full" style={{ top: '100%' }}>
            <div className="h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-brassLight drop-shadow-[0_0_6px_rgba(226,196,124,0.8)]" />
          </div>
          <div ref={dashRef} className="absolute left-4 h-0 border-t border-dashed border-brassLight/80" style={{ top: '100%', width: '34vw' }} />
          <div ref={heightRef} className="absolute left-[22%] font-mono text-[9px] tracking-[0.22em] text-brassLight" style={{ top: '100%' }}>
            0.0 M
          </div>
          <p ref={topTagRef} className="absolute -top-6 left-2 whitespace-nowrap font-mono text-[9px] tracking-[0.22em] text-cream/75">
            G+1 · 0.0 M
          </p>
        </div>
      </div>

      {/* ---- Giant LEVEL number ---- */}
      <div className="absolute right-4 top-12 text-right sm:right-7 sm:top-14 lg:right-10 lg:hidden">
        <p className="font-mono text-[9px] tracking-[0.55em] text-cream/70 sm:text-[10px]">LEVEL</p>
        <b
          ref={lvlRef}
          className="block font-display text-[clamp(4.5rem,12vw,9.5rem)] font-semibold leading-[0.82] text-cream/95 drop-shadow-[0_12px_42px_rgba(10,8,5,0.55)]"
        >
          0
        </b>
      </div>

      {/* ---- Stat ledger (right, under the number) ---- */}
      <dl className="absolute right-4 top-[calc(6.4rem+11vw)] space-y-3.5 text-right sm:right-7 sm:top-[calc(8.5rem+9vw)] lg:right-10 lg:top-[calc(11rem+6vw)] lg:hidden">
        {[
          { k: 'BRICKS LAID', r: bricksRef, u: '' },
          { k: 'CEMENT POURED', r: cementRef, u: ' M³' },
          { k: 'STEEL PLACED', r: steelRef, u: ' T' },
        ].map((s) => (
          <div key={s.k}>
            <dt className="font-mono text-[8px] tracking-[0.32em] text-cream/60 sm:text-[9px]">{s.k}</dt>
            <dd className="font-display text-[22px] font-medium leading-tight text-cream/95 sm:text-[27px]">
              <span ref={s.r}>0</span>
              <span className="text-[13px] font-normal text-cream/70 sm:text-[15px]">{s.u}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* ---- Milestone timeline (bottom) ---- */}
      <ol className="hud-timeline absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 border-t border-cream/15 bg-gradient-to-t from-ink/45 to-transparent px-3 pb-2.5 pt-2 sm:px-6 sm:pb-3">
        {MILESTONES.map((m, i) => (
          <li
            key={m.label}
            ref={(el) => { itemsRef.current[i] = el; }}
            className="flex min-w-0 flex-1 flex-col items-center gap-1"
          >
            <i className="hud-dot" />
            <span className="font-mono text-[7.5px] tracking-[0.14em] text-cream/55 sm:text-[8.5px]">{m.q}</span>
            <span className="w-full truncate text-center font-mono text-[7px] font-bold tracking-[0.12em] text-cream/85 sm:text-[9px] sm:tracking-[0.22em]">
              {m.label}
            </span>
          </li>
        ))}
      </ol>

      {/* ---- Under-construction status pill ---- */}
      <div className="absolute bottom-[calc(3.4rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2.5 rounded-full border border-brassLight/30 bg-ink/45 px-4 py-2 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brassLight opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brassLight" />
          </span>
          <span className="font-mono text-[9px] tracking-[0.3em] text-cream/85">UNDER CONSTRUCTION</span>
        </div>
      </div>
    </div>
  );
}
