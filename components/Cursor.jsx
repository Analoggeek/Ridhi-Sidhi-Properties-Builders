'use client';

import { useEffect, useRef } from 'react';

/* Lerped trailing cursor ring — desktop only, purely decorative */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('pointermove', move, { passive: true });

    const hoverIn = () => ringRef.current?.classList.add('cursor-big');
    const hoverOut = () => ringRef.current?.classList.remove('cursor-big');
    const els = document.querySelectorAll('a, button, input, textarea, select, [role="button"]');
    els.forEach((el) => {
      el.addEventListener('mouseenter', hoverIn);
      el.addEventListener('mouseleave', hoverOut);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      els.forEach((el) => {
        el.removeEventListener('mouseenter', hoverIn);
        el.removeEventListener('mouseleave', hoverOut);
      });
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block print:hidden" aria-hidden="true">
      <div ref={dotRef} className="absolute left-0 top-0">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-brass" />
      </div>
      <div ref={ringRef} className="cursor-ring absolute left-0 top-0">
        <div className="cursor-ring-inner" />
      </div>
    </div>
  );
}
