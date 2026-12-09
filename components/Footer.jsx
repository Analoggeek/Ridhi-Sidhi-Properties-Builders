'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import MapSection from './MapSection';
import { Marquee } from './Reveal';

const BRANDS = [
  { name: 'UltraTech Cement', tag: 'Cement' },
  { name: 'Tata Steel', tag: 'Steel' },
  { name: 'Astral Pipes', tag: 'Pipes' },
  { name: 'Jaquar', tag: 'Bathware' },
  { name: 'Finolex Pipes', tag: 'Pipes' },
];

const QUICK = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
  { href: '/sitemap', label: 'Sitemap' },
];

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
  }, []);

  const email = settings?.email || 'ridhisidhiproperties@gmail.com';
  const wa1 = settings?.whatsappPrimary || '7454077778';
  const wa2 = settings?.whatsappSecondary || '8239000098';

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      {/* Brass top edge */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-brass to-transparent" />

      {/* Brand marquee */}
      <div className="border-b border-white/10 py-7">
        <p className="mb-5 text-center text-[10px] font-bold uppercase tracking-[0.42em] text-cream/45">
          Trusted materials, premium finish
        </p>
        <Marquee speed={42}>
          {BRANDS.map((b) => (
            <div key={b.name} className="flex shrink-0 items-center gap-3 opacity-70 transition-opacity hover:opacity-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brass/30 bg-white/5 font-display text-lg text-brassLight">
                {b.name[0]}
              </span>
              <div>
                <p className="text-[15px] font-semibold tracking-wide">{b.name}</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-cream/45">{b.tag}</p>
              </div>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Map */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-12 lg:px-8">
        <MapSection dark />

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-cream/65">
              Plot purchase, loan assistance, turnkey construction aur property dealing —
              Sri Ganganagar ki bharosemand firm.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-1 hover:border-brass hover:text-brassLight">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-1 hover:border-brass hover:text-brassLight">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.32em] text-brassLight">Explore</h4>
            <ul className="mt-5 space-y-3">
              {QUICK.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-2 text-[14px] text-cream/70 transition-colors hover:text-brassLight">
                    <span className="h-px w-0 bg-brass transition-all duration-300 group-hover:w-5" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.32em] text-brassLight">Services</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-cream/70">
              <li>Plot Purchase & Registry</li>
              <li>Plot / Home Loan Assistance</li>
              <li>Turnkey Construction</li>
              <li>Renovation & Interior</li>
              <li>Property Dealing (Buy / Sell / Rent)</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.32em] text-brassLight">Contact</h4>
            <ul className="mt-5 space-y-4 text-[14px]">
              <li>
                <a href={`mailto:${email}`} className="group flex items-start gap-3 text-cream/70 hover:text-brassLight">
                  <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/></svg>
                  <span className="break-all">{email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:+91${wa1}`} className="flex items-center gap-3 text-cream/70 hover:text-brassLight">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z"/></svg>
                  +91 {wa1} <span className="text-cream/40">· Sudhir</span>
                </a>
              </li>
              <li>
                <a href={`tel:+91${wa2}`} className="flex items-center gap-3 text-cream/70 hover:text-brassLight">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z"/></svg>
                  +91 {wa2} <span className="text-cream/40">· Kuldeep</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar, Rajasthan 335001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12px] text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Ridhi Sidhi Properties & Builders. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>GSTIN: <strong className="text-cream/75">08APRPG2966F1ZK</strong></span>
            <span className="hidden h-3 w-px bg-white/20 md:block" />
            <Link href="/admin/login" className="transition-colors hover:text-brassLight">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
