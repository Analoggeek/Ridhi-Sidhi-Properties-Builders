import Link from 'next/link';
import { Reveal, TiltCard, SectionHeading } from '@/components/Reveal';
import TinyWorkers from '@/components/TinyWorkers';
import MapSection from '@/components/MapSection';

export const metadata = {
  title: 'About Us — Sudhir Goswami & Kuldeep Godara',
  description:
    'Ridhi Sidhi Properties & Builders — Sri Ganganagar. Founders: Sudhir Goswami (7454077778), Kuldeep Godara (8239000098). Office: C-12, Ridhi Sidhi 2nd, near Pari Chowk. GSTIN 08APRPG2966F1ZK.',
  alternates: { canonical: '/about' },
};

const FOUNDERS = [
  {
    name: 'Sudhir Goswami',
    role: 'Co-Founder · Construction Head',
    phone: '7454077778',
    initials: 'SG',
    tone: 'from-[#24402F] to-[#31543D]',
    bio: 'Site execution and construction quality are his responsibility. From material to finishing — he personally checks everything.',
    focus: ['Site Execution', 'Quality Check', 'Timely Delivery'],
  },
  {
    name: 'Kuldeep Godara',
    role: 'Co-Founder · Property & Finance Head',
    phone: '8239000098',
    initials: 'KG',
    tone: 'from-[#B98B4B] to-[#8f6a34]',
    bio: 'Property deals, loans and registry. He works directly with banks and the tehsil — so your work moves faster.',
    focus: ['Plot Dealing', 'Loan Assistance', 'Registry & Legal'],
  },
];

const TIMELINE = [
  { year: '2014', title: 'The Beginning', desc: 'Started with property dealing — in Sri Ganganagar.' },
  { year: '2017', title: 'Construction Division', desc: 'Turnkey construction services launch.' },
  { year: '2020', title: 'Brand Tie-ups', desc: 'UltraTech, Tata Steel, Astral, Jaquar, Finolex — official sourcing.' },
  { year: '2023', title: '250+ Families', desc: 'Crossed the mark of 250+ families and 18+ projects.' },
  { year: '2026', title: 'Stone Farmhouse', desc: '40×125 farmhouse project — coming soon.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — minimal */}
      <section className="relative overflow-hidden bg-ink px-5 pb-12 pt-32 text-cream lg:px-8">
        <TinyWorkers count={2} seed={5} />
        <div className="pointer-events-none absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Our Identity</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.3rem, 5.5vw, 4.2rem)] font-semibold leading-[1.05]">
              Sri Ganganagar’s own name — <span className="text-brass">since 2014</span>.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Founders */}
      <section className="px-5 py-14 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Founders</p>
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.1}>
                <TiltCard strength={6}>
                  <div className="card-3d overflow-hidden">
                    <div className={`relative flex h-48 items-end bg-gradient-to-br ${f.tone}`}>
                      <div className="pointer-events-none absolute inset-0 opacity-40">
                        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                        <div className="absolute -bottom-14 right-6 h-44 w-44 rounded-full bg-ink/25 blur-2xl" />
                      </div>
                      <div className="absolute left-7 top-1/2 flex h-28 w-28 -translate-y-1/2 scale-100 items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-cream/40" />
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-cream/30 bg-cream/12 font-display text-[1.9rem] font-semibold text-cream backdrop-blur-sm">
                          {f.initials}
                        </div>
                      </div>
                      <div className="ml-[9.5rem] pb-6">
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream/70">{f.role.split('·')[0].trim()}</p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
                    </div>

                    <div className="p-7">
                      <h2 className="font-display text-[1.65rem] font-semibold leading-tight">{f.name}</h2>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brass">{f.role.split('·')[1]?.trim()}</p>
                      <p className="mt-4 text-[14px] leading-[1.8] text-ink/75">{f.bio}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {f.focus.map((t) => (
                          <span key={t} className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink/65">
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={`https://wa.me/91${f.phone}?text=${encodeURIComponent(`Hello ${f.name}! I would like to know more about your services.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-6 w-full"
                      >
                        WhatsApp: +91 {f.phone}
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Firm facts + journey — side by side */}
      <section className="bg-[#efe6d2] px-5 py-14 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          {/* Facts */}
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Firm Details</p>
            </Reveal>
            <Reveal delay={0.07}>
              <div className="card-3d mt-7 p-8">
                <dl className="space-y-5">
                  {[
                    ['Firm Name', 'Ridhi Sidhi Properties & Builders'],
                    ['GSTIN', '08APRPG2966F1ZK'],
                    ['Office', 'C-12, Ridhi Sidhi 2nd, near Pari Chowk,\nSri Ganganagar, Rajasthan 335001'],
                    ['Contact', 'Sudhir — +91 7454077778\nKuldeep — +91 8239000098'],
                    ['Timing', 'Mon – Sat · 9:30 AM – 7:30 PM (Sunday closed)'],
                  ].map(([k, v]) => (
                    <div key={k} className="border-b border-ink/10 pb-4 last:border-0 last:pb-0">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-brass">{k}</dt>
                      <dd className="mt-1 whitespace-pre-line text-[15px] font-semibold leading-relaxed text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Journey */}
          <div>
            <Reveal delay={0.08}>
              <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Our Journey</p>
            </Reveal>
            <div className="relative mt-7">
              <div className="absolute bottom-3 left-[21px] top-3 w-[2px] bg-gradient-to-b from-brass via-brass/45 to-transparent" />
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.07}>
                  <div className="relative flex gap-5 pb-7">
                    <div className="relative z-10 flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border-2 border-brass bg-cream text-[9.5px] font-bold text-brass">
                      {t.year}
                    </div>
                    <div className="pt-1.5">
                      <h3 className="font-display text-[1.15rem] font-semibold text-ink">{t.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map + CTA */}
      <section className="px-5 py-14 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="mb-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Location</p>
                <h2 className="mt-3 font-display text-[1.9rem] font-semibold leading-tight">
                  Office: Near Pari Chowk
                </h2>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">Contact Us</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MapSection />
          </Reveal>
        </div>
      </section>
    </>
  );
}
