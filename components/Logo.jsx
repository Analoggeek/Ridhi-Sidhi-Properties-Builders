'use client';

import Link from 'next/link';

export function LogoMark({ size = 44, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-[3px] shadow-soft ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-emblem.png"
        alt="Ridhi Sidhi Properties & Builders"
        className="h-full w-full object-contain"
        draggable="false"
      />
    </span>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="group inline-block">
      <span className="glass-light inline-flex items-center justify-center rounded-2xl p-2.5 transition-transform duration-500 group-hover:-translate-y-0.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/logo-full.png"
          alt="Ridhi Sidhi Properties & Builders — Building Your Better Tomorrow"
          className="h-[72px] w-auto sm:h-24"
          draggable="false"
        />
      </span>
    </Link>
  );
}
