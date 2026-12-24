import Link from 'next/link';
import { Sparkles, Building2, ShieldCheck, Store, Hammer, LandPlot, BadgeCheck, Phone } from 'lucide-react';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import TinyWorkers from '@/components/TinyWorkers';
import { Reveal, WordReveal, SectionHeading, MagneticButton, Marquee, Counter, TiltCard } from '@/components/Reveal';
import ProjectsClient from '@/components/ProjectsClient';
import Testimonials from '@/components/Testimonials';
import { readDB } from '@/lib/store';

export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ridhisidhipropertiesbuilders.vercel.app';

const features = [
  { Icon: LandPlot, title: 'Plot Purchase & Registry', desc: 'Verified plots with clear titles, registry support and honest paperwork guidance.' },
  { Icon: ShieldCheck, title: 'Loan Assistance', desc: 'Home & plot loan guidance with document support from application to disbursement.' },
  { Icon: Hammer, title: 'Turnkey Construction', desc: 'Homes and commercial spaces built with branded material and supervised quality.' },
  { Icon: Store, title: 'Commercial Investment', desc: 'Shops and rental properties with property management and rent collection.' },
  { Icon: Building2, title: 'Property Management', desc: 'Tenant handling, maintenance and rent collection for your properties.' },
  { Icon: Sparkles, title: 'After-Sale Support', desc: 'We stay available after handover — the relationship continues after the deal.' },
];

const stats = [
  { value: 250, suffix: '+', label: 'Happy Families' },
  { value: 18, suffix: '+', label: 'Years of Trust' },
  { value: 45, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Transparent Deals' },
];

const steps = [
  { n: '01', title: 'Consultation', desc: 'Understand your plot, home or investment needs.' },
  { n: '02', title: 'Site Visit', desc: 'Free site visit with a complete location and documentation check.' },
  { n: '03', title: 'Documentation & Loan', desc: 'Registry work and loan assistance from our team.' },
  { n: '04', title: 'Construction & Handover', desc: 'Supervised construction with on-time handover.' },
];

export default async function HomePage() {
  const db = await readDB();
  const featured = (db.projects || []).slice(0, 3);

  return (
    <>
      <Hero />

      {/* marquee strip */}
      <div className="border-y border-ink/8 bg-cream-2 py-5">
        <Marquee speed={36}>
          {[
            'Verified Plots', 'Plot Purchase Loan', 'Turnkey Construction', 'Commercial Rental',
            'Property Management', 'Sri Ganganagar', 'Free Site Visit', 'Registry Support', 'Branded Material',
          ].map((item) => (
            <span key={item} className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-ink-3">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      {/* about / why us */}
      <section className="relative overflow-hidden bg-cream pb-24 pt-16 sm:pb-32 sm:pt-28">
        <div className="absolute inset-0 bg-blueprint opacity-40" />
        <TinyWorkers count={3} seed={3} />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-brass/25 bg-brass/10 px-4 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.32em] text-brassDeep">Who We Are</span>
              </div>
            </Reveal>
            <h2 className="max-w-xl font-display text-[clamp(2.25rem, 4.8vw, 4.35rem)] font-semibold leading-[1.0] tracking-tight text-ink">
              <WordReveal text="A name built on trust, not just construction." />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-ink-3">
                Ridhi Sidhi Properties & Builders is a Sri Ganganagar based property and construction firm.
                From plot purchase and registry to loan support, construction and commercial rental —
                everything is managed under one roof by a team you can meet in person.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <Reveal key={s.label}>
                  <div className="rounded-[22px] border border-ink/8 bg-white p-6 shadow-soft">
                    <p className="font-display text-[34px] font-semibold leading-none tracking-tight text-brassDeep">
                      <Counter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-3">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          {/* mobile: simple stacked cards */}
          <div className="space-y-4 lg:hidden">
            <div className="rounded-[22px] bg-gradient-to-br from-brass to-brassDeep p-[2px]">
              <div className="rounded-[21px] bg-ink p-6">
                <Building2 size={30} className="text-brassLight" />
                <p className="mt-4 font-display text-[22px] font-semibold leading-tight text-cream">
                  Property + Construction, one team.
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-cream/70">
                  Deals, loans, registry, building and management — coordinated by one firm.
                </p>
              </div>
            </div>
            <div className="rounded-[22px] border border-ink/10 bg-white p-6 shadow-lift">
              <div className="flex items-center gap-3">
                <BadgeCheck size={22} className="shrink-0 text-brass" />
                <p className="font-display text-[18px] font-semibold text-ink">Clear documentation</p>
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink-3">
                Every deal is backed by verified papers and honest guidance.
              </p>
            </div>
          </div>

          {/* lg+: layered composition */}
          <TiltCard className="relative hidden min-h-[560px] lg:block">
            <div className="absolute left-0 top-0 h-[58%] w-[82%] rounded-[26px] bg-gradient-to-br from-brass to-brassDeep p-[2px]">
              <div className="h-full w-full rounded-[25px] bg-ink p-9">
                <Building2 size={40} className="text-brassLight" />
                <p className="mt-6 font-display text-[30px] font-semibold leading-tight text-cream">
                  Property + Construction, one team.
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-cream/70">
                  Deals, loans, registry, building and management — coordinated by one firm.
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-[72%] rounded-[26px] border border-ink/10 bg-white p-8 shadow-lift">
              <div className="flex items-center gap-3">
                <BadgeCheck size={26} className="text-brass" />
                <p className="font-display text-[21px] font-semibold text-ink">Clear documentation</p>
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-3">
                Every deal is backed by verified papers and honest guidance.
              </p>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* features */}
      <section className="relative overflow-hidden bg-cream-2 pb-24 pt-16 sm:pb-32 sm:pt-28">
        <TinyWorkers count={2} seed={7} />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="All types of property solutions"
            sub="Six service lines, one accountable team — everything your land, home or investment needs."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Reveal key={f.title}>
                <TiltCard className="rounded-[22px] border border-ink/8 bg-white p-6 shadow-soft sm:rounded-[26px] sm:p-8">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl sm:h-14 sm:w-14"
                    style={{ background: 'linear-gradient(135deg, #c99b4e, #a87f3d)' }}
                  >
                    <f.Icon size={24} className="text-white" />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold tracking-tight text-ink sm:mt-6 sm:text-[21px]">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-3 sm:mt-3 sm:text-[14.5px]">{f.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* brands */}
      <BrandStrip />

      {/* process */}
      <section className="relative overflow-hidden bg-cream-2 pb-24 pt-16 sm:pb-32 sm:pt-28">
        <TinyWorkers count={3} seed={11} />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="A simple, transparent process"
            sub="Four clear steps — no surprises between first call and final handover."
          />
          {/* mobile: compact rows */}
          <div className="mt-12 space-y-7 sm:hidden">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass/35 bg-white shadow-soft">
                    <span className="font-display text-[15px] font-semibold text-brassDeep">{s.n}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink-3">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* sm+: card grid */}
          <div className="relative mt-16 hidden gap-10 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-[46px] hidden h-[2px] bg-gradient-to-r from-brass/20 via-brass/45 to-brass/20 lg:block" />
            {steps.map((s) => (
              <Reveal key={s.n}>
                <div className="relative">
                  <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full border border-brass/30 bg-cream shadow-brass">
                    <span className="font-display text-[26px] font-semibold text-brassDeep">{s.n}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-3">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* featured projects */}
      <section className="relative overflow-hidden bg-cream px-5 pb-24 pt-8 sm:pb-28 sm:pt-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Featured Projects"
            title="What we are building"
            sub="Live list from our projects page — every project on quality material with transparent timelines."
          />
          <ProjectsClient initialProjects={featured} limit={3} />
          <Reveal delay={0.2}>
            <div className="mt-10 flex justify-center">
              <Link href="/projects" className="btn-primary !px-9 !py-4">
                View All Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* testimonials */}
      <Testimonials />

      {/* CTA */}
      <section className="relative overflow-hidden bg-brass pb-24 pt-16 sm:pb-32 sm:pt-28">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/10 blur-2xl" />
        <TinyWorkers count={2} seed={19} />
        <div className="absolute -bottom-28 -left-20 h-[360px] w-[360px] rounded-full bg-ink/10 blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2.25rem, 5vw, 4.55rem)] font-semibold leading-[1.0] tracking-tight text-white">
              <WordReveal text="Your land, your home, your future." />
            </h2>
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">
                Talk to us today for a free site visit and honest advice — no pressure, just clarity.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton as={Link} href="/contact" className="btn bg-ink px-9 py-5 text-[15px] font-semibold text-cream hover:bg-ink-2">
                  Book Free Site Visit
                </MagneticButton>
                <MagneticButton as="a" href="tel:+917454077778" className="btn glass px-9 py-5 text-[15px] font-semibold text-white hover:bg-white/20">
                  <Phone size={16} className="mr-2 inline" /> +91 74540 77778
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateMetadata() {
  return {
    title: 'Ridhi Sidhi Properties & Builders — Plots, Loans & Construction in Sri Ganganagar',
    description:
      'Trusted property dealer and construction company in Sri Ganganagar. Plot purchase, registry, loan assistance, turnkey construction and commercial rental.',
    alternates: { canonical: `${siteUrl}/` },
    openGraph: { images: ['/og-image.png'], type: 'website' },
    twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
  };
}
