'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const LINKS = [
  {
    href: '/',
    label: 'Home',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    href: '/about',
    label: 'About',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <circle cx="17" cy="9.5" r="2.5" /><path d="M16 14.6c2.4.2 4 1.9 4.5 4.4" />
      </svg>
    ),
  },
  {
    href: '/services',
    label: 'Services',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    href: '/projects',
    label: 'Projects',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M4 21V8l8-4 8 4v13" /><path d="M2 21h20" /><path d="M9 21v-5h6v5" />
        <path d="M8.5 10.5h2M13.5 10.5h2" />
      </svg>
    ),
  },
  {
    href: '/stories',
    label: 'Stories',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <rect x="3" y="4" width="18" height="16" rx="4" /><path d="m10.2 8.8 5 3.2-5 3.2z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: '/contact',
    label: 'Contact',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3 18.7 18.7 0 0 1-5.8-5.8 19 19 0 0 1-3-8.4A2 2 0 0 1 3.7 2h2.6a2 2 0 0 1 2 1.7c.12.9.35 1.8.68 2.7a2 2 0 0 1-.46 2.1l-1.1 1.1a15.5 15.5 0 0 0 5.8 5.8l1.1-1.1a2 2 0 0 1 2.1-.46c.9.33 1.8.56 2.7.68a2 2 0 0 1 1.7 2.05z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide on scroll down, reveal on scroll up (like a floating header)
      if (y > lastY.current + 4 && y > 260) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isAdmin) return null;

  const onHero = pathname === '/' && !scrolled;

  return (
    <>
      {/* ===== Top bar ===== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'border-b border-ink/10 bg-cream/88 py-2.5 shadow-soft backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo light={onHero} />

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative rounded-full px-4 py-2 text-[13.5px] font-semibold tracking-wide transition-colors duration-300 ${
                    active ? 'text-brass' : onHero ? 'text-cream/90 hover:text-cream' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  {l.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-brass to-brassLight" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Mobile quick WhatsApp */}
            <a
              href="https://wa.me/917454077778?text=Namaste!%20Mujhe%20jaankari%20chahiye."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                onHero ? 'border-cream/30 bg-ink/25 text-cream' : 'border-ink/12 bg-white/60 text-ink'
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/></svg>
            </a>

            <Link href="/contact" className={`btn hidden !px-6 !py-3 text-[13px] lg:inline-flex ${onHero ? 'btn-brass' : 'btn-primary'}`}>
              Book Free Site Visit
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Mobile bottom navigation ===== */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/92 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Bottom navigation"
      >
        <div className="grid grid-cols-6">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative flex flex-col items-center gap-1 py-2.5 transition-colors ${
                  active ? 'text-brass' : 'text-ink/55'
                }`}
              >
                {active && <span className="absolute top-0 h-[2.5px] w-8 rounded-b-full bg-brass" />}
                <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${active ? 'bg-brass/12' : ''}`}>
                  {l.icon}
                </span>
                <span className={`text-[9px] leading-none tracking-[0.06em] ${active ? 'font-extrabold' : 'font-semibold'}`}>
                  {l.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
