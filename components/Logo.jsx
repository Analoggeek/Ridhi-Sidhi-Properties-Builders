'use client';

import Link from 'next/link';

export function LogoMark({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg-badge" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#24402F" />
          <stop offset="100%" stopColor="#14110D" />
        </linearGradient>
        <linearGradient id="lg-brass" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#E7C98F" />
          <stop offset="55%" stopColor="#B98B4B" />
          <stop offset="100%" stopColor="#D9B477" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#lg-badge)" stroke="url(#lg-brass)" strokeWidth="2.5" />
      {/* roof */}
      <path d="M14 30 L32 13 L50 30" stroke="url(#lg-brass)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* pillars */}
      <path d="M21 30 V49" stroke="url(#lg-brass)" strokeWidth="4" strokeLinecap="round" />
      <path d="M43 30 V49" stroke="url(#lg-brass)" strokeWidth="4" strokeLinecap="round" />
      {/* foundation */}
      <path d="M14 51.5 H50" stroke="url(#lg-brass)" strokeWidth="4" strokeLinecap="round" />
      {/* window glow */}
      <rect x="28" y="34" width="8" height="10" rx="2" fill="url(#lg-brass)" opacity="0.9" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <LogoMark size={46} className="transition-transform duration-500 group-hover:rotate-[6deg] group-hover:scale-105" />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-[17px] font-semibold tracking-wide ${light ? 'text-cream' : 'text-ink'}`}>
          Ridhi Sidhi
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-brassLight' : 'text-brass'}`}>
          Properties & Builders
        </span>
      </span>
    </Link>
  );
}
