import Link from 'next/link';
import { Reveal, TiltCard, Counter, SectionHeading } from '@/components/Reveal';
import MapSection from '@/components/MapSection';

export const metadata = {
  title: 'About Us — Founders, Story & Values',
  description:
    'Ridhi Sidhi Properties & Builders ke founders Sudhir Goswami (7454077778) aur Kuldeep Godara (8239000098). Sri Ganganagar ki trusted property firm — plots, loans, construction. GSTIN 08APRPG2966F1ZK.',
  alternates: { canonical: '/about' },
};

const FOUNDERS = [
  {
    name: 'Sudhir Goswami',
    role: 'Co-Founder · Construction & Execution Head',
    phone: '7454077778',
    initials: 'SG',
    tone: 'from-[#24402F] to-[#31543D]',
    bio: 'Construction ka har phase — drawing se lekar delivery tak — Sudhir ji ki nigrani mein hota hai. Site quality, material standard aur timeline unki personal zimmedari hai. Local vendors aur labour network ke saath 12+ saal ka tajurba.',
    focus: ['Site Supervision', 'Quality Control', 'Turnkey Delivery'],
  },
  {
    name: 'Kuldeep Godara',
    role: 'Co-Founder · Property & Finance Head',
    phone: '8239000098',
    initials: 'KG',
    tone: 'from-[#B98B4B] to-[#8f6a34]',
    bio: 'Property dealing, loan processing aur legal documentation — Kuldeep ji ki expertise hai. Bank tie-ups aur local registry network ki wajah se clients ki loan approval aur registry fastest timeline mein complete hoti hai.',
    focus: ['Plot Dealing', 'Loan Assistance', 'Legal & Registry'],
  },
];

const TIMELINE = [
  { year: '2014', title: 'Shuruaat', desc: 'Sri Ganganagar mein property dealing ki chhoti si shuruaat — ek vision ke saath.' },
  { year: '2017', title: 'Construction Division', desc: 'Turnkey construction services launch — pehla residential project deliver.' },
  { year: '2020', title: 'Brand Partnerships', desc: 'UltraTech, Tata Steel, Astral, Jaquar, Finolex ke saath official sourcing tie-ups.' },
  { year: '2023', title: '250+ Families', desc: '250+ khush families, 18+ delivered projects ka milestone touch kiya.' },
  { year: '2026', title: 'Stone Farmhouse', desc: '40×125 signature farmhouse project ka announcement — coming soon.' },
];

const VALUES = [
  {
    title: 'Bharosa',
    desc: 'Har deal transparent. Har promise nibhaya jata hai — agreement se pehle bhi, baad bhi.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M12 2 4 6v6c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>
    ),
  },
  {
    title: 'Quality',
    desc: 'Branded material, skilled labour aur regular third-party quality checks — compromise zero.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="m12 2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 16.9 5.9 20.4l1.5-6.8L2.2 9l6.9-.7L12 2z"/></svg>
    ),
  },
  {
    title: 'Transparency',
    desc: 'Clear costing, written timelines aur regular progress updates — na hidden charges, na surprises.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>
    ),
  },
  {
    title: 'After-Sales',
    desc: 'Delivery ke baad bhi support chalta hai — possession ke ek saal tak full assistance.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M3 12a9 9 0 1 0 9-9"/><path d="M3 3v6h6"/><path d="M12 7v5l3 2"/></svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero band */}
      <section className="relative overflow-hidden bg-ink px-5 pb-24 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-brass/20 blur-[110px]" />
          <div className="absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-forest/50 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Hamari Kahani</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem, 6vw, 4.6rem)] font-semibold leading-[1.02]">
              Do partner. Ek vision. <span className="text-gradient-brass">Hazaron ghar.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              Ridhi Sidhi Properties & Builders — Sri Ganganagar, Rajasthan ki apni property firm.
              Plot purchase se loan, aur construction se interior tak — hum aapke poore journey
              mein partner hain.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-11 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm">
                <p className="font-display text-4xl font-semibold text-brassLight"><Counter to={12} suffix="+ Years" /></p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-cream/55">Market Experience</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm">
                <p className="font-display text-4xl font-semibold text-brassLight"><Counter to={250} suffix="+ Families" /></p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-cream/55">Served with pride</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm">
                <p className="font-display text-4xl font-semibold text-brassLight">18+ Projects</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-cream/55">Delivered & ongoing</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founders */}
      <section className="px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Founders"
            title={<>Jo log <span className="text-gradient-brass">bharosa</span> banate hain</>}
            sub="Do experienced hands — ek construction ka master, ek property aur finance ka expert."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.12}>
                <TiltCard strength={7}>
                  <div className="card-3d overflow-hidden">
                    {/* Photo placeholder — client images baad mein add karenge */}
                    <div className={`relative flex h-64 items-center justify-center bg-gradient-to-br ${f.tone}`}>
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-cream/30 bg-cream/10 font-display text-[2.4rem] font-semibold text-cream backdrop-blur-sm">
                        {f.initials}
                      </div>
                      <div className="absolute bottom-4 right-4 rounded-full border border-cream/25 bg-ink/35 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-cream/85 backdrop-blur-md">
                        Photo coming soon
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                    </div>

                    <div className="p-8">
                      <h3 className="font-display text-[1.75rem] font-semibold leading-tight">{f.name}</h3>
                      <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brass">{f.role}</p>
                      <p className="mt-5 text-[14.5px] leading-[1.85] text-ink/72">{f.bio}</p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {f.focus.map((t) => (
                          <span key={t} className="rounded-full border border-ink/10 bg-ink/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/70">
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={`https://wa.me/91${f.phone}?text=${encodeURIComponent(`Namaste ${f.name} ji! Aapki firm ki services ke baare mein jaankari chahiye.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-7 w-full"
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23z"/></svg>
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

      {/* Firm info + timeline */}
      <section className="bg-[#efe6d2] px-5 py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">The Firm</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] sm:text-[3.1rem]">
                Registered. Verified. <span className="text-gradient-brass">Accountable.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="card-3d mt-9 p-8">
                <dl className="space-y-6">
                  <div className="flex flex-col gap-1 border-b border-ink/10 pb-5">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-brass">Firm Name</dt>
                    <dd className="text-[17px] font-semibold text-ink">Ridhi Sidhi Properties & Builders</dd>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-ink/10 pb-5">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-brass">GSTIN</dt>
                    <dd className="text-[17px] font-semibold tracking-[0.08em] text-ink">08APRPG2966F1ZK</dd>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-ink/10 pb-5">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-brass">Registered Office</dt>
                    <dd className="text-[16px] font-semibold leading-relaxed text-ink">
                      C-12, Ridhi Sidhi 2nd, near Pari Chowk,<br />
                      Sri Ganganagar, Rajasthan 335001
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-brass">Contact Numbers</dt>
                    <dd className="text-[16px] font-semibold text-ink">
                      Sudhir Goswami — +91 7454077778<br />
                      Kuldeep Godara — +91 8239000098
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Timeline */}
          <div>
            <Reveal delay={0.1}>
              <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Our Journey</p>
            </Reveal>
            <div className="relative mt-9">
              <div className="absolute bottom-3 left-[22px] top-3 w-[2px] bg-gradient-to-b from-brass via-brass/50 to-transparent" />
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.09}>
                  <div className="relative flex gap-6 pb-9">
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brass bg-cream text-[10px] font-bold text-brass">
                      {t.year}
                    </div>
                    <div className="pt-1.5">
                      <h3 className="font-display text-[1.3rem] font-semibold text-ink">{t.title}</h3>
                      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-ink/68">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Values"
            title={<>Chaar khambhe, <span className="text-gradient-brass">jiske upar</span> firm khadi hai</>}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <TiltCard strength={8}>
                  <div className="card-3d h-full p-8">
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-forest text-brassLight">
                      {v.icon}
                    </div>
                    <h3 className="mt-5 font-display text-[1.35rem] font-semibold">{v.title}</h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink/68">{v.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[#efe6d2] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Find Us"
            title="Hamara office, aapke paas"
            sub="Pari Chowk ke paas — visit karne se pehle call kar lein, team ready rahegi."
          />
          <Reveal delay={0.15}>
            <div className="mt-12">
              <MapSection />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 text-center">
              <Link href="/contact" className="btn-primary !px-9 !py-4">Contact Karein</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
