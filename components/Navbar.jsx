'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
  /* Full logo (never cropped) + the name beside it. */
  return (
    <Link href="/" className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-full.png"
        alt="Ridhi Sidhi Properties & Builders — Building Your Better Tomorrow"
        className="h-[54px] w-auto object-contain drop-shadow-[0_2px_10px_rgba(20,50,120,0.18)] sm:h-[62px] lg:h-[68px]"
        draggable="false"
      />
      <div className="leading-tight">
        <p className={`font-display text-[16px] font-semibold tracking-tight lg:text-[18px] ${dark ? 'text-ink' : 'text-cream'}`}>
          Ridhi Sidhi
        </p>
        <p className={`text-[9px] font-bold uppercase tracking-[0.28em] lg:text-[10px] ${dark ? 'text-ink-3' : 'text-cream/70'}`}>
          Properties & Builders
        </p>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
          dark ? 'border-b border-white/55 bg-white/65 shadow-soft backdrop-blur-2xl' : 'bg-gradient-to-b from-ink/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 lg:h-[84px] lg:px-8">
          <Wordmark dark={dark} />

          <nav className="hidden items-center gap-9 lg:flex xl:gap-11">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`group relative text-[14.5px] font-semibold tracking-wide transition-colors lg:text-[15px] ${linkColor}`}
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
            <MagneticButton as={Link} href="/contact" className="btn-brass whitespace-nowrap !px-5 !py-2.5 text-[12.5px] lg:text-[13px]">
              Book Free Site Visit
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation — liquid glass */}
      <nav className="fixed bottom-0 inset-x-0 z-50 lg:hidden">
        <div className="glass-light mx-3 mb-3 flex items-center justify-between rounded-[26px] px-1.5 py-1.5">
          {bottomLinks.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-1 flex-col items-center gap-0.5 rounded-[18px] px-1 py-2.5"
              >
                {active && (
                  <motion.span
                    layoutId="bottomNav"
                    className="absolute inset-0 rounded-[18px] border border-white/85"
                    style={{
                      background: 'linear-gradient(165deg, rgba(255,255,255,0.85), rgba(255,255,255,0.55) 55%, rgba(255,255,255,0.75))',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.95), 0 8px 20px rgba(20,17,13,0.10)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={19} className={`relative ${active ? 'text-brassDeep' : 'text-ink-3'}`} strokeWidth={active ? 2.4 : 1.9} />
                <span className={`relative text-[9px] font-bold uppercase tracking-[0.1em] ${active ? 'text-brassDeep' : 'text-ink-3'}`}>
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
