import Link from 'next/link';
import { Sparkles, Building2, ShieldCheck, Store, Hammer, LandPlot, BadgeCheck, Phone, MapPin, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import TinyWorkers from '@/components/TinyWorkers';
import { Reveal, WordReveal, SectionHeading, MagneticButton, Marquee, Counter, TiltCard } from '@/components/Reveal';
import ProjectsClient from '@/components/ProjectsClient';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import { readDB } from '@/lib/store';

export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ridhisidhipropertiesbuilders.vercel.app';

const features = [
  { Icon: LandPlot, title: 'Plot Purchase & Registry', desc: 'Verified plots with clear titles, registry support and honest paperwork guidance — every paper checked before you pay.' },
  { Icon: ShieldCheck, title: 'Loan Assistance', desc: 'Home & plot loan guidance with complete document support, from application to final disbursement.' },
  { Icon: Hammer, title: 'Turnkey Construction', desc: 'Homes and commercial spaces built with branded material, stage-wise supervision and weekly photo updates.' },
  { Icon: Store, title: 'Commercial Investment', desc: 'Shops and rental properties with property management, rent collection and smooth tenant handling.' },
  { Icon: Building2, title: 'Property Management', desc: 'Tenant handling, maintenance and rent collection for your properties — regular updates, zero chasing.' },
  { Icon: Sparkles, title: 'After-Sale Support', desc: 'We stay available after handover — repair guidance, resale help and paperwork. The relationship continues.' },
];

const stats = [
  { value: 250, suffix: '+', label: 'Happy Families' },
  { value: 18, suffix: '+', label: 'Years of Trust' },
  { value: 45, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Transparent Deals' },
];

const steps = [
  { n: '01', title: 'Consultation', desc: 'Understand your plot, home or investment needs — honestly, over one conversation.', time: 'Day 1' },
  { n: '02', title: 'Site Visit', desc: 'Free site visit with a complete location and documentation check.', time: 'At your convenience' },
  { n: '03', title: 'Documentation & Loan', desc: 'Registry work and loan assistance handled by our own team, end to end.', time: 'Week 1 – 2' },
  { n: '04', title: 'Construction & Handover', desc: 'Supervised construction with branded material and on-time handover.', time: 'Till handover' },
];

const aboutPoints = [
  'Clear titles — every paper verified before any deal',
  'Branded material only, with bills shared openly',
  'Weekly site photo updates during construction',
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
            <span key={item} className="flex items-center gap-4 text-[12.5px] font-bold uppercase tracking-[0.32em] text-ink-3">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      {/* about / why us */}
      <section className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-blueprint opacity-40" />
        <TinyWorkers count={3} seed={3} />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-brass/25 bg-brass/10 px-4 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-brassDeep">Who We Are</span>
              </div>
            </Reveal>
            <h2 className="max-w-xl font-display text-[clamp(2.4rem, 4.6vw, 4.1rem)] font-semibold leading-[1.05] tracking-tight text-ink">
              <WordReveal text="A name built on trust, not just construction." />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-ink-3 lg:text-[18px] lg:leading-[1.7]">
                Ridhi Sidhi Properties &amp; Builders is a Sri Ganganagar based property and construction firm.
                From plot purchase and registry to loan support, construction and commercial rental —
                everything is managed under one roof by a team you can meet in person.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <ul className="mt-7 space-y-3.5">
                {aboutPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <BadgeCheck size={21} className="mt-0.5 shrink-0 text-brass" strokeWidth={2.1} />
                    <span className="text-[15.5px] font-medium leading-snug text-ink-2 lg:text-base">{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="mt-9 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06}>
                  <div className="rounded-[22px] border border-ink/8 bg-white p-6 shadow-soft lg:p-7">
                    <p className="font-display text-[38px] font-semibold leading-none tracking-tight text-brassDeep lg:text-[44px]">
                      <Counter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-ink-3">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.25}>
              <Link href="/about" className="btn-ghost mt-8 !px-7 !py-3.5 text-[14.5px]">
                More About Us
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
            </Reveal>
          </div>

          {/* visual panel — image-led on every screen, with one honest
              overlapping card that fills the space instead of floating */}
          <div className="relative">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[28px] shadow-lift ring-1 ring-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/projects/house-evening.jpg"
                  alt="A finished home built by Ridhi Sidhi, photographed in the evening"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[540px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" aria-hidden="true" />
                <div className="glass absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl p-5 sm:inset-x-auto sm:right-5 sm:max-w-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-brassLight">
                    <Building2 size={24} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="font-display text-[19px] font-semibold leading-tight text-ink">
                      Property + Construction, one team.
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink/70">
                      Deals, loans, registry, building and management — coordinated by one firm.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-4 flex items-start gap-4 rounded-[24px] border border-ink/10 bg-white p-6 shadow-lift lg:absolute lg:-bottom-9 lg:left-9 lg:mt-0 lg:max-w-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brass/15 text-brassDeep">
                  <BadgeCheck size={23} strokeWidth={2.1} />
                </span>
                <div>
                  <p className="font-display text-[20px] font-semibold leading-tight text-ink">Clear documentation</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-3">
                    Every deal is backed by verified papers and honest guidance — from registry to handover.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="relative overflow-hidden bg-cream-2 py-16 sm:py-20 lg:py-24">
        <TinyWorkers count={2} seed={7} />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="All types of property solutions"
            sub="Six service lines, one accountable team — everything your land, home or investment needs, without running between offices."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {features.map((f) => (
              <Reveal key={f.title} className="h-full">
                <TiltCard className="h-full rounded-[22px] border border-ink/8 bg-white p-6 shadow-soft sm:rounded-[26px] sm:p-8">
                  <div className="flex h-full flex-col">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl sm:h-14 sm:w-14"
                      style={{ background: 'linear-gradient(135deg, #c99b4e, #a87f3d)' }}
                    >
                      <f.Icon size={24} className="text-white" strokeWidth={1.9} />
                    </div>
                    <h3 className="mt-4 font-display text-[18px] font-semibold tracking-tight text-ink sm:mt-6 sm:text-[21px] lg:text-[22px]">{f.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-3 sm:mt-3 sm:text-[15.5px] sm:leading-[1.65]">{f.desc}</p>
                    <Link
                      href="/services"
                      className="group mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-bold text-brassDeep transition-colors hover:text-ink"
                    >
                      Know more
                      <ArrowRight size={15} strokeWidth={2.4} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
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
      <section className="relative overflow-hidden bg-cream-2 py-16 sm:py-20 lg:py-24">
        <TinyWorkers count={3} seed={11} />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="A simple, transparent process"
            sub="Four clear steps — no surprises between the first call and the final handover."
          />
          {/* mobile: compact rows */}
          <div className="mt-12 space-y-8 sm:hidden">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass/35 bg-white shadow-soft">
                    <span className="font-display text-[15px] font-semibold text-brassDeep">{s.n}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[19px] font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-ink-3">{s.desc}</p>
                    <span className="mt-2.5 inline-block rounded-full border border-brass/25 bg-brass/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-brassDeep">
                      {s.time}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* sm+: card grid */}
          <div className="relative mt-14 hidden gap-10 sm:grid sm:grid-cols-2 sm:mt-16 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-[40px] hidden h-[2px] bg-gradient-to-r from-brass/20 via-brass/45 to-brass/20 lg:block" />
            {steps.map((s) => (
              <Reveal key={s.n}>
                <div className="relative">
                  <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full border border-brass/30 bg-cream shadow-brass">
                    <span className="font-display text-[24px] font-semibold text-brassDeep">{s.n}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-ink-3">{s.desc}</p>
                  <span className="mt-4 inline-block rounded-full border border-brass/25 bg-brass/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brassDeep">
                    {s.time}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* featured projects */}
      <section className="relative overflow-hidden bg-cream px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Featured Projects"
            title="What we are building"
            sub="Live list from our projects page — every project on quality material with transparent timelines."
          />
          <ProjectsClient initialProjects={featured} limit={3} />
          <Reveal delay={0.2}>
            <div className="mt-12 flex justify-center">
              <Link href="/projects" className="btn-primary !px-9 !py-4 text-[15px]">
                View All Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platinum map utilization band — homepage se direct map + live construction plots */}
      {db.settings?.platinumMapEnabled !== false && (
        <section className="relative overflow-hidden bg-ink px-5 py-16 text-cream sm:py-20 lg:px-8 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-blueprint" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Ridhi Sidhi Enclave-2 · Platinum</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08]">
                  🗺️ Apna plot map par dhundho
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-cream/72">
                  ~899 plots ka map — plot number search karo, map seedha wahin le jayega. 🔨 dikhe to construction ki video dekho.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link href="/projects#platinum-map" className="btn-brass !px-7 !py-4 text-[14px] font-bold">
                    🗺️ Platinum Plot Map Dekho
                  </Link>
                  {(db.constructionPlots || []).length > 0 && (
                    <Link
                      href={`/projects?plot=${encodeURIComponent(db.constructionPlots[0].plotNumber)}#platinum-map`}
                      className="btn glass !px-7 !py-4 text-[14px] font-bold text-white hover:bg-white/20"
                    >
                      🔨 Live Construction: {db.constructionPlots[0].plotNumber}
                    </Link>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              <div className="card-3d p-7 text-ink">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brass">🔨 Live Construction</p>
                <h3 className="mt-2 font-display text-[1.45rem] font-semibold">Abhi chal raha kaam</h3>
                <div className="mt-5 space-y-3">
                  {(db.constructionPlots || []).length === 0 && (
                    <p className="rounded-2xl border border-dashed border-ink/15 bg-ink/[0.03] px-4 py-3.5 text-[13px] text-ink/60">
                      Construction wale plots yahan dikhenge — map par hammer 🔨 unhi par lagega.
                    </p>
                  )}
                  {(db.constructionPlots || []).map((p) => (
                    <Link
                      key={p.id}
                      href={`/projects?plot=${encodeURIComponent(p.plotNumber)}#platinum-map`}
                      className="block rounded-2xl border border-ink/10 bg-white/70 px-4 py-3.5 transition-colors hover:border-brass/60"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-[14px] font-bold">🔨 {p.plotNumber}</span>
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#92400e]">{p.status}</span>
                      </span>
                      <span className="mt-2 block h-2 overflow-hidden rounded-full bg-ink/10">
                        <span className="block h-full rounded-full bg-gradient-to-r from-[#d97706] to-[#f59e0b]" style={{ width: `${Math.min(100, Math.max(0, p.progress || 0))}%` }} />
                      </span>
                      <span className="mt-1 block text-[11.5px] font-semibold text-ink/55">{Math.round(p.progress || 0)}% complete — video dekho →</span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* testimonials */}
      <Testimonials />

      {/* FAQ */}
      <Faq />

      {/* CTA */}
      <section className="relative overflow-hidden bg-brass py-16 sm:py-20 lg:py-24">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/10 blur-2xl" />
        <TinyWorkers count={2} seed={19} />
        <div className="absolute -bottom-28 -left-20 h-[360px] w-[360px] rounded-full bg-ink/10 blur-2xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-[clamp(2.4rem, 5vw, 4.4rem)] font-semibold leading-[1.05] tracking-tight text-white">
              <WordReveal text="Your land, your home, your future." />
            </h2>
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/90 lg:text-[19px] lg:leading-[1.7]">
                Talk to us today for a free site visit and honest advice — no pressure, just clarity.
                Bring your questions; we will bring the paperwork, the site and straight answers.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <MagneticButton as={Link} href="/contact" className="btn bg-ink px-9 py-5 text-base font-semibold text-cream hover:bg-ink-2">
                  Book Free Site Visit
                </MagneticButton>
                <MagneticButton as="a" href="tel:+917454077778" className="btn glass px-9 py-5 text-base font-semibold text-white hover:bg-white/20">
                  <Phone size={17} className="mr-2 inline" strokeWidth={2.2} /> +91 74540 77778
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* contact card — fills the desktop right column with useful,
              real information instead of empty brass space */}
          <Reveal delay={0.2}>
            <div className="rounded-[26px] bg-ink p-7 text-cream shadow-lift sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-brassLight">Talk to us today</p>
              <p className="mt-3 font-display text-[26px] font-semibold leading-tight sm:text-[30px]">
                Two numbers. One office.<br />Zero pressure.
              </p>
              <div className="mt-6">
                {[
                  { Icon: Phone, label: 'Sudhir — Construction', value: '+91 74540 77778', href: 'tel:+917454077778' },
                  { Icon: Phone, label: 'Kuldeep — Property & Deals', value: '+91 82390 00098', href: 'tel:+918239000098' },
                  { Icon: MessageCircle, label: 'WhatsApp us anytime', value: 'Chat now', href: 'https://wa.me/917454077778?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20Ridhi%20Sidhi%20Properties%20%26%20Builders.' },
                ].map(({ Icon, label, value, href }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors last:border-0 hover:border-brass/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-brassLight transition-colors group-hover:bg-brass group-hover:text-ink">
                      <Icon size={19} strokeWidth={2.1} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.18em] text-cream/55">{label}</span>
                      <span className="block truncate text-[16.5px] font-bold text-cream">{value}</span>
                    </span>
                    <ArrowRight size={17} className="ml-auto shrink-0 text-brassLight opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </a>
                ))}
                <div className="flex items-start gap-4 pt-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-brassLight">
                    <MapPin size={19} strokeWidth={2.1} />
                  </span>
                  <span>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.18em] text-cream/55">Visit the office</span>
                    <span className="mt-0.5 block text-[15px] leading-snug text-cream/90">
                      C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-brassLight">
                      <Clock size={14} strokeWidth={2.2} /> Mon – Sat · 9:30 AM – 7:30 PM
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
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
