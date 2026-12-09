'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { House, Building2, Newspaper, Info, Phone } from 'lucide-react';
import { MagneticButton } from './Reveal';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/stories', label: 'Stories' },
];

const bottomLinks = [
  { href: '/', label: 'Home', Icon: House },
  { href: '/projects', label: 'Projects', Icon: Building2 },
  { href: '/stories', label: 'Stories', Icon: Newspaper },
  { href: '/about', label: 'About', Icon: Info },
  { href: '/contact', label: 'Contact', Icon: Phone },
];

function Wordmark({ dark }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-brass shadow-brass">
        <div className="absolute inset-[3px] rounded-[13px] border border-white/35" />
        <span className="font-display text-[17px] font-semibold text-white">RS</span>
      </div>
      <div className="leading-tight">
        <p className={`font-display text-[16px] font-semibold tracking-tight ${dark ? 'text-ink' : 'text-cream'}`}>
          Ridhi Sidhi
        </p>
        <p className={`text-[9.5px] font-bold uppercase tracking-[0.32em] ${dark ? 'text-ink-3' : 'text-cream/70'}`}>
          Properties & Builders
        </p>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  /* Icons stay visible at every scroll position:
     cream over the dark hero at the very top, ink once a light background scrolls under. */
  const dark = scrolled;
  const linkColor = dark
    ? 'text-ink-2 hover:text-brassDeep'
    : 'text-cream hover:text-brassLight';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          dark ? 'border-b border-ink/8 bg-cream/92 backdrop-blur-lg' : 'bg-gradient-to-b from-ink/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
          <Wordmark dark={dark} />

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`group relative text-[13.5px] font-semibold tracking-wide transition-colors ${linkColor}`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-brass transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton as={Link} href="/contact" className="hidden btn-brass items-center gap-2 px-5 py-2.5 text-[13px] sm:inline-flex">
              Book Free Site Visit
            </MagneticButton>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors lg:hidden ${
                dark ? 'border-ink/12 text-ink' : 'border-cream/30 text-cream'
              }`}
            >
              <div className="flex w-5 flex-col gap-[5px]">
                <span className={`h-[2px] w-full rounded bg-current transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
                <span className={`h-[2px] w-full rounded bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
                <span className={`h-[2px] w-full rounded bg-current transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-ink/8 bg-cream/97 backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1 px-5 py-5">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`rounded-2xl px-4 py-3 text-[15px] font-semibold ${
                      pathname === l.href ? 'bg-brass/12 text-brassDeep' : 'text-ink-2'
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link href="/contact" className="btn-brass mt-2 inline-flex items-center justify-center gap-2 py-3 text-[14px]">
                  Book Free Site Visit
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-50 lg:hidden">
        <div className="mx-3 mb-3 flex items-center justify-between rounded-3xl border border-ink/10 bg-cream/95 px-2 py-2 shadow-lift backdrop-blur-xl">
          {bottomLinks.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-1 flex-col items-center gap-1 rounded-2xl py-2"
              >
                {active && (
                  <motion.span
                    layoutId="bottomNav"
                    className="absolute inset-0 rounded-2xl bg-brass/14"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={19} className={`relative ${active ? 'text-brassDeep' : 'text-ink-3'}`} strokeWidth={active ? 2.4 : 1.9} />
                <span className={`relative text-[9px] font-bold uppercase tracking-[0.12em] ${active ? 'text-brassDeep' : 'text-ink-3'}`}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
