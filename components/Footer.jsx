'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import MapSection from './MapSection';
import { Marquee } from './Reveal';

const BRANDS = [
  { name: 'UltraTech Cement', logo: '/brands/ultratech.png' },
  { name: 'Tata Steel', logo: '/brands/tatasteel.png' },
  { name: 'Astral Pipes', logo: '/brands/astral.png' },
  { name: 'Jaquar', logo: '/brands/jaquar.png' },
  { name: 'Finolex Pipes', logo: '/brands/finolex.png' },
];

const QUICK = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
  { href: '/sitemap', label: 'Sitemap' },
];

const SERVICES = [
  'Plot Purchase & Registry',
  'Plot / Home Loan Assistance',
  'Turnkey Construction',
  'Renovation & Interior',
  'Property Dealing (Buy / Sell / Rent)',
];

function SectionTitle({ children }) {
  return (
    <h4 className="text-[11px] font-bold uppercase tracking-[0.34em] text-brassLight">{children}</h4>
  );
}

function GlassLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[13.5px] font-medium text-cream/80 transition-all hover:border-brass/45 hover:bg-white/[0.12] hover:text-cream"
    >
      <span>{children}</span>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="shrink-0 text-brassLight opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </Link>
  );
}

export default function Footer() {
  const [settings, setSettings] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
  }, []);

  const email = settings?.email || 'ridhisidhiproperties@gmail.com';
  const wa1 = settings?.whatsappPrimary || '7454077778';
  const wa2 = settings?.whatsappSecondary || '8239000098';

  if (pathname?.startsWith('/admin')) return null;

  /* These pages carry their own map section — keep only one map per page. */
  const hasPageMap = ['/about', '/contact', '/projects'].some((p) => pathname?.startsWith(p));

  return (
    <footer className="footer-nav-pad relative overflow-hidden bg-ink text-cream">
      {/* glass top edge */}
      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-brass to-transparent" />

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 sm:pt-14 lg:px-8">
        {/* Brand card */}
        <div className="glass rounded-[26px] border-white/12 bg-white/[0.06] p-6 sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Logo />
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/65">
                Plot purchase, loan assistance, turnkey construction and property dealing —
                Sri Ganganagar’s trusted firm.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/stories" aria-label="Site stories"
                className="glass flex h-11 w-11 items-center justify-center rounded-full border-white/20 text-cream/85 transition-all hover:-translate-y-1 hover:text-brassLight">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>
              </Link>
              <a href={`https://wa.me/91${wa1}?text=${encodeURIComponent('Hello! I would like to know more about Ridhi Sidhi Properties & Builders services.')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="glass flex h-11 w-11 items-center justify-center rounded-full border-white/20 text-cream/85 transition-all hover:-translate-y-1 hover:text-brassLight">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Links + Services + Contact */}
        <div className="mt-9 grid gap-9 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.25fr]">
          {/* Explore */}
          <div>
            <SectionTitle>Explore</SectionTitle>
            <div className="mt-4 grid gap-2.5">
              {QUICK.map((l) => (
                <GlassLink key={l.href} href={l.href}>{l.label}</GlassLink>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <SectionTitle>Services</SectionTitle>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((sName) => (
                <li key={sName} className="flex items-start gap-2.5 text-[13px] leading-snug text-cream/75">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brass/80" />
                  {sName}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <SectionTitle>Reach Us</SectionTitle>
            <div className="mt-4 space-y-2.5">
              <a href={`mailto:${email}`} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[13px] text-cream/80 transition-colors hover:border-brass/45 hover:text-cream">
                <svg className="shrink-0 text-brassLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7 10-7" /></svg>
                <span className="break-all">{email}</span>
              </a>
              <a href={`tel:+91${wa1}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[13px] text-cream/80 transition-colors hover:border-brass/45 hover:text-cream">
                <svg className="shrink-0 text-brassLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z" /></svg>
                +91 {wa1} <span className="text-cream/45">· Sudhir</span>
              </a>
              <a href={`tel:+91${wa2}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[13px] text-cream/80 transition-colors hover:border-brass/45 hover:text-cream">
                <svg className="shrink-0 text-brassLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z" /></svg>
                +91 {wa2} <span className="text-cream/45">· Kuldeep</span>
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[13px] text-cream/80">
                <svg className="mt-0.5 shrink-0 text-brassLight" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <div>
                  <p className="leading-snug">C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar, Rajasthan 335001</p>
                  <p className="mt-1 text-[11.5px] font-semibold text-brassLight">Mon – Sat · 9:30 AM – 7:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand marquee */}
        <div className="mt-10 overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.05] px-5 py-5">
          <p className="mb-4 text-center text-[9.5px] font-bold uppercase tracking-[0.32em] text-cream/50">
            Only branded material — UltraTech, Tata Steel, Astral, Jaquar, Finolex
          </p>
          <Marquee speed={42}>
            {BRANDS.map((b) => (
              <div key={b.name} className="flex h-10 shrink-0 items-center opacity-70 transition-opacity hover:opacity-100">
                <img src={b.logo} alt={b.name} className="h-full w-auto max-w-[128px] rounded-lg object-contain bg-white/90 px-2.5 py-1" loading="lazy" />
              </div>
            ))}
          </Marquee>
        </div>

        {/* Map (only on pages that don't already show one) */}
        {!hasPageMap && (
          <div className="mt-9">
            <MapSection dark />
          </div>
        )}

        {/* Bottom bar */}
        <div className="mt-9 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-[11.5px] text-cream/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Ridhi Sidhi Properties & Builders. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>GSTIN: <strong className="text-cream/75">08APRPG2966F1ZK</strong></span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <Link href="/admin/login" className="transition-colors hover:text-brassLight">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
