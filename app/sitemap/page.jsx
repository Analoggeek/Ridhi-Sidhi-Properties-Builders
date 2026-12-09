import Link from 'next/link';
import { Reveal, SectionHeading } from '@/components/Reveal';

export const metadata = {
  title: 'Sitemap — All Pages',
  description: 'Ridhi Sidhi Properties & Builders website ki saari pages ki list — Home, About, Services, Projects, Stories, Contact.',
  alternates: { canonical: '/sitemap' },
};

const PAGES = [
  { href: '/', label: 'Home', desc: '3D hero, services overview, Stone Farmhouse teaser, testimonials.' },
  { href: '/about', label: 'About Us', desc: 'Founders Sudhir Goswami & Kuldeep Godara, firm details, GSTIN, journey.' },
  { href: '/services', label: 'Services', desc: 'Plot purchase, loan assistance, turnkey construction, renovation, dealing, legal.' },
  { href: '/projects', label: 'Our Projects', desc: 'Live & upcoming projects with map — Stone Farmhouse, Enclave, Commercial Hub.' },
  { href: '/stories', label: 'Stories', desc: 'YouTube & Instagram reels — dekhein, like karein, share karein.' },
  { href: '/contact', label: 'Contact Us', desc: 'Mail, WhatsApp, phone numbers, office address aur Google Map location.' },
];

export default function SitemapPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink px-5 pb-16 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[22rem] w-[22rem] rounded-full bg-brass/20 blur-[110px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Navigation</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-[clamp(2.4rem, 5.5vw, 4.2rem)] font-semibold leading-[1.05]">
              Sitemap — <span className="text-gradient-brass">saari pages</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Quick Navigation" title="Kahan jaana hai?" />
          <div className="mt-12 space-y-4">
            {PAGES.map((p, i) => (
              <Reveal key={p.href} delay={i * 0.06}>
                <Link href={p.href} className="card-3d group flex items-center justify-between gap-6 p-7">
                  <div>
                    <h2 className="font-display text-[1.35rem] font-semibold text-ink transition-colors group-hover:text-brass">
                      {p.label}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink/62">{p.desc}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:translate-x-1.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="card-3d mt-10 p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">For Search Engines</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/68">
                XML sitemap: <code className="rounded bg-ink/[0.06] px-2 py-0.5 text-[12px] font-semibold">/sitemap.xml</code> ·
                Robots: <code className="rounded bg-ink/[0.06] px-2 py-0.5 text-[12px] font-semibold">/robots.txt</code>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
