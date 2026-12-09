import Link from 'next/link';
import { ArrowUpRight, Sparkles, Building2, ShieldCheck, Store, Hammer, LandPlot, BadgeCheck, Phone } from 'lucide-react';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import { Reveal, WordReveal, SectionHeading, MagneticButton, Marquee, Counter, TiltCard } from '@/components/Reveal';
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

const statusChip = (s) => {
  const v = String(s || '').toLowerCase();
  if (v.includes('coming')) return 'bg-brass text-white';
  if (v.includes('progress') || v.includes('construction')) return 'bg-amber-500 text-white';
  return 'bg-emerald-500 text-white';
};

export default async function HomePage() {
  const db = await readDB();
  const projects = (db.projects || []).slice(0, 4);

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
      <section className="relative overflow-hidden bg-cream py-28">
        <div className="absolute inset-0 bg-blueprint opacity-40" />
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
          <TiltCard className="relative min-h-[560px]">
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
      <section className="bg-cream-2 py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="All types of property solutions"
            sub="Six service lines, one accountable team — everything your land, home or investment needs."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Reveal key={f.title}>
                <TiltCard className="rounded-[26px] border border-ink/8 bg-white p-8 shadow-soft">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, #c99b4e, #a87f3d)' }}
                  >
                    <f.Icon size={24} className="text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-semibold tracking-tight text-ink">{f.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-3">{f.desc}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* projects preview */}
      <section className="bg-cream py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              center={false}
              eyebrow="Our Projects"
              title="Where we are building"
              sub="A quick look at current and upcoming work across Sri Ganganagar."
            />
            <MagneticButton as={Link} href="/projects" className="btn-brass px-7 py-4 text-[14px]">
              View All Projects <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Reveal key={p.id || i} delay={i * 0.08}>
                <TiltCard className="group overflow-hidden rounded-[24px] border border-ink/8 bg-white shadow-soft">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt={p.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{ background: i % 2 ? 'linear-gradient(135deg,#6b5b45,#b08d57)' : 'linear-gradient(135deg,#2e2a22,#8f6a34)' }}
                      >
                        <div className="absolute inset-0 bg-blueprint opacity-25" />
                        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent opacity-70" />
                    <div className="absolute left-3.5 top-3.5">
                      <span className={`rounded-full px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.22em] ${statusChip(p.status)}`}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-[18px] font-semibold tracking-tight text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[12.5px] font-medium text-ink-3">{p.location}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* brands */}
      <BrandStrip />

      {/* process */}
      <section className="bg-cream-2 py-28">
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

      {/* CTA */}
      <section className="relative overflow-hidden bg-brass py-28">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/10 blur-2xl" />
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
                <MagneticButton as="a" href="tel:+917454077778" className="btn border-2 border-white/40 px-9 py-5 text-[15px] font-semibold text-white hover:bg-white/12">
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
