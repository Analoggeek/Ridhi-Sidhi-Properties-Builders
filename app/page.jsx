import Link from 'next/link';
import Hero from '@/components/Hero';
import { Reveal, TiltCard, Counter, SectionHeading } from '@/components/Reveal';
import BrandStrip from '@/components/BrandStrip';
import Testimonials from '@/components/Testimonials';

const SERVICES = [
  {
    title: 'Plot Purchase & Registry',
    desc: 'Verified plots, clear title. Search report se registry tak — sab sambhalte hain.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 21h18M5 21V8l7-5 7 5v13" /><path d="M9 21v-6h6v6" /><path d="M9 10h.01M15 10h.01" />
      </svg>
    ),
  },
  {
    title: 'Plot / Home Loan',
    desc: 'Top banks ke saath tie-ups. Eligibility check se approval tak — hum karenge.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M7 15h4" />
      </svg>
    ),
  },
  {
    title: 'Turnkey Construction',
    desc: 'Foundation se finish tak. Fixed timeline, transparent costing, weekly updates.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 21V10l8-6 8 6v11" /><path d="M9 21v-7h6v7" /><path d="M2 10h20" />
      </svg>
    ),
  },
  {
    title: 'Renovation & Interior',
    desc: 'Modular kitchen, false ceiling, flooring, painting — budget ke andar.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 3 4 9v12h16V9l-8-6z" /><path d="M9 21v-8h6v8" /><path d="M4 9h16" />
      </svg>
    ),
  },
  {
    title: 'Property Dealing',
    desc: 'Buy, sell, rent — residential, commercial, agricultural. Sahi daam dilate hain.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /><path d="M8 11h6M11 8v6" />
      </svg>
    ),
  },
  {
    title: 'Legal & Documentation',
    desc: 'Registry, mutation, NOC, POA — har kaagaz expert haathon mein.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /><path d="M9 13h6M9 17h6" />
      </svg>
    ),
  },
];

const STATS = [
  { value: 12, suffix: '+', label: 'Saal ka Tajurba' },
  { value: 250, suffix: '+', label: 'Khush Families' },
  { value: 18, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Verified Properties' },
];

/* Project card art — hand-drawn blueprint style (no stock/emoji art) */
function ProjectArt({ kind }) {
  const common = { fill: 'none', stroke: 'rgba(247,242,232,0.85)', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full">
      {kind === 'farmhouse' && (
        <g {...common}>
          <path d="M40 120h150" />
          <path d="M60 120V72l45-32 45 32v48" />
          <path d="M92 120V92h24v28" />
          <path d="M75 84h12M123 84h12" />
          <circle cx="176" cy="98" r="12" />
          <path d="M170 98h12M176 92v12" />
        </g>
      )}
      {kind === 'plots' && (
        <g {...common}>
          <path d="M35 122h150" />
          <rect x="50" y="52" width="52" height="44" rx="3" />
          <rect x="118" y="52" width="52" height="44" rx="3" />
          <path d="M76 52v44M144 52v44M50 74h52M118 74h52" />
          <path d="M50 106h120" />
          <circle cx="66" cy="114" r="2.4" fill="rgba(247,242,232,0.85)" stroke="none" />
          <circle cx="110" cy="114" r="2.4" fill="rgba(247,242,232,0.85)" stroke="none" />
          <circle cx="154" cy="114" r="2.4" fill="rgba(247,242,232,0.85)" stroke="none" />
        </g>
      )}
      {kind === 'shops' && (
        <g {...common}>
          <path d="M35 122h150" />
          <rect x="55" y="58" width="110" height="64" rx="3" />
          <path d="M55 82h110" />
          <path d="M82 122V96h22v26M118 96h24v14h-24z" />
          <path d="M55 58l12-14h86l12 14" />
          <path d="M100 68h20" />
        </g>
      )}
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ============ Stats strip ============ */}
      <section className="relative z-10 -mt-20 px-5 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="glass-panel grid grid-cols-2 gap-px overflow-hidden rounded-3xl !bg-white/75 p-0 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <div key={s.label} className={`px-6 py-8 text-center ${i < 3 ? 'lg:border-r' : ''} border-ink/10 ${i < 2 ? 'border-b lg:border-b-0' : ''}`}>
                  <p className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.26em] text-ink/55">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ Why us ============ */}
      <section className="relative px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brass">Sri Ganganagar ki apni firm</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-[clamp(2.1rem, 4.5vw, 3.1rem)] font-semibold leading-[1.1] tracking-tight">
                Bharosa kaam se banta hai, baaton se nahi.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.85] text-ink/72">
                Plot ki jaanch ho, loan ki file ho ya ghar ka kaam — har step par hum khud
                khade milenge. Jo likha quotation mein, wahi paisa. Jo promise kiya, wahi material.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-3.5">
                {[
                  'Har property ki legal jaanch — bina compromise',
                  'UltraTech, Tata Steel, Astral, Jaquar — sirf branded material',
                  'Na hidden charges, na last-minute surprises',
                  'Loan se registry tak — ek hi team',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m5 13 4 4L19 7" /></svg>
                    </span>
                    <span className="text-[15px] font-medium leading-relaxed text-ink/85">{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.26}>
              <Link href="/about" className="btn-primary mt-9">
                Hamare Baare Mein
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </Reveal>
          </div>

          {/* Firm card — facts, not fluff */}
          <Reveal delay={0.15}>
            <div className="relative mx-auto max-w-md">
              <TiltCard className="card-3d relative overflow-hidden !rounded-[2rem] p-9" strength={7}>
                <div className="absolute inset-0 bg-blueprint-ink opacity-60" />
                <div className="relative">
                  <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-brass">Firm card</p>
                  <p className="mt-4 font-display text-[1.75rem] font-semibold leading-snug">
                    Ridhi Sidhi Properties<br />& Builders
                  </p>
                  <div className="mt-6 space-y-3.5 text-[13px]">
                    <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                      <span className="font-semibold uppercase tracking-[0.14em] text-ink/50 text-[10.5px]">GSTIN</span>
                      <span className="font-semibold tracking-[0.06em] text-ink">08APRPG2966F1ZK</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                      <span className="font-semibold uppercase tracking-[0.14em] text-ink/50 text-[10.5px]">Office</span>
                      <span className="text-right font-semibold text-ink">Pari Chowk, Sri Ganganagar</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                      <span className="font-semibold uppercase tracking-[0.14em] text-ink/50 text-[10.5px]">Timing</span>
                      <span className="text-right font-semibold text-ink">Mon–Sat · 9:30–7:30</span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-semibold uppercase tracking-[0.14em] text-ink/50 text-[10.5px]">Seva</span>
                      <span className="text-right font-semibold text-ink">Plot · Loan · Ghar</span>
                    </div>
                  </div>
                  <div className="mt-7 rounded-2xl bg-ink p-5 text-cream">
                    <p className="text-[12.5px] leading-relaxed">
                      "Inhone humein sirf plot nahi dilaya, poora ghar banwa kar diya — bina kisi tension ke."
                    </p>
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-brassLight">— Sharma Family, Sri Ganganagar</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ Services ============ */}
      <section className="relative overflow-hidden bg-[#efe6d2] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Services"
            title="Jo kaam karte hain, poora karte hain"
            sub="Property ki har zaroorat ke liye ek hi team."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <TiltCard className="h-full" strength={8}>
                  <div className="card-3d group h-full overflow-hidden p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-brassLight transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                      {s.icon}
                    </div>
                    <h3 className="mt-6 font-display text-[1.35rem] font-semibold leading-snug">{s.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink/68">{s.desc}</p>
                    <Link href="/services" className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.18em] text-brass">
                      Aur jaanein
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Stone Farmhouse feature ============ */}
      <section className="relative overflow-hidden bg-ink px-5 py-24 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-brass/40 bg-brass/10 px-4 py-2">
                <span className="h-2 w-2 animate-pulseDot rounded-full bg-brassLight" />
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-brassLight">Coming Soon</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.2rem, 5vw, 3.4rem)] font-semibold leading-[1.05]">
                Stone Farmhouse
                <span className="block text-brassLight">40 × 125 — Peaceful. Private.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.9] text-cream/72">
                Private swimming pool, landscaped garden, covered parking aur signature stone
                elevation. Sheher ki bheed se door — par har suvidha ke paas.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {['Private Pool', 'Garden', 'Covered Parking', 'Stone Elevation'].map((f, i) => (
                <Reveal key={f} delay={0.18 + i * 0.05}>
                  <div className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-4 text-center">
                    <p className="text-[12px] font-bold text-cream">{f}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.38}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/projects" className="btn-brass">Project Details</Link>
                <a
                  href="https://wa.me/917454077778?text=Namaste!%20Mujhe%20Stone%20Farmhouse%20(40x125)%20ke%20baare%20mein%20jaankari%20chahiye."
                  target="_blank" rel="noopener noreferrer"
                  className="btn border border-cream/25 text-cream hover:bg-cream/10"
                >
                  WhatsApp पर पूछें
                </a>
              </div>
            </Reveal>
          </div>

          {/* Architectural blueprint card */}
          <Reveal delay={0.2}>
            <div className="dark-panel overflow-hidden p-2">
              <div className="relative rounded-[1.4rem] bg-gradient-to-br from-[#1c2f22] via-[#22352a] to-[#16241b] p-8">
                <svg viewBox="0 0 400 300" className="w-full">
                  <defs>
                    <linearGradient id="bp-line" x1="0" y1="0" x2="400" y2="300">
                      <stop offset="0%" stopColor="#D9B477" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#7fae7a" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>
                  <rect x="20" y="20" width="360" height="260" rx="10" stroke="url(#bp-line)" strokeWidth="2" fill="none" strokeDasharray="8 6">
                    <animate attributeName="stroke-dashoffset" from="0" to="28" dur="2.2s" repeatCount="indefinite" />
                  </rect>
                  <rect x="120" y="60" width="160" height="90" rx="6" stroke="#D9B477" strokeWidth="2.4" fill="rgba(217,180,119,0.08)" />
                  <path d="M110 60 L200 22 L290 60" stroke="#D9B477" strokeWidth="2.4" fill="none" />
                  <rect x="182" y="112" width="36" height="38" stroke="#D9B477" strokeWidth="2" fill="rgba(217,180,119,0.12)" />
                  <rect x="240" y="185" width="105" height="55" rx="27" stroke="#7fd4e8" strokeWidth="2.2" fill="rgba(127,212,232,0.1)">
                    <animate attributeName="opacity" values="0.85;1;0.85" dur="3s" repeatCount="indefinite" />
                  </rect>
                  <circle cx="85" cy="205" r="16" stroke="#8fce8f" strokeWidth="2" fill="rgba(143,206,143,0.12)" />
                  <circle cx="62" cy="238" r="11" stroke="#8fce8f" strokeWidth="2" fill="rgba(143,206,143,0.12)" />
                  <circle cx="112" cy="242" r="12" stroke="#8fce8f" strokeWidth="2" fill="rgba(143,206,143,0.12)" />
                  <rect x="55" y="72" width="52" height="62" rx="6" stroke="#e0a56b" strokeWidth="2" fill="rgba(224,165,107,0.08)" />
                  <text x="81" y="108" textAnchor="middle" fill="#e0a56b" fontSize="11" fontFamily="sans-serif" fontWeight="700">P</text>
                  <text x="200" y="105" textAnchor="middle" fill="#D9B477" fontSize="13" fontFamily="sans-serif" fontWeight="700">FARMHOUSE</text>
                  <text x="292" y="218" textAnchor="middle" fill="#7fd4e8" fontSize="11" fontFamily="sans-serif" fontWeight="700">POOL</text>
                  <text x="85" y="190" textAnchor="middle" fill="#8fce8f" fontSize="10" fontFamily="sans-serif" fontWeight="700">GARDEN</text>
                  <text x="200" y="272" textAnchor="middle" fill="rgba(247,242,232,0.55)" fontSize="10.5" fontFamily="sans-serif" fontWeight="700" letterSpacing="3">40 X 125 SQ.YD</text>
                </svg>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cream/45">Site Layout</p>
                    <p className="mt-1 text-[14px] font-semibold text-cream">Conceptual Blueprint</p>
                  </div>
                  <div className="rounded-full border border-brass/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-brassLight">
                    Booking Interest Open
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ Brands ============ */}
      <BrandStrip />

      {/* ============ Projects teaser ============ */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Projects"
            title="Chal rahe hain. Ban chuke hain."
            sub="Har project — quality, timeline aur transparency ke saath."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Stone Farmhouse', status: 'Coming Soon', size: '40 × 125 sq.yd', tone: 'from-[#24402F] to-[#31543D]', art: 'farmhouse' },
              { title: 'Ridhi Sidhi Enclave', status: 'Plots Available', size: '100 – 200 sq.yd', tone: 'from-[#B98B4B] to-[#8f6a34]', art: 'plots' },
              { title: 'Commercial Hub', status: 'Under Construction', size: '250 – 1200 sq.ft', tone: 'from-[#A65A3E] to-[#7c3f2a]', art: 'shops' },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <TiltCard strength={9}>
                  <Link href="/projects" className="block">
                    <div className="card-3d group overflow-hidden">
                      <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${p.tone}`}>
                        <div className="absolute inset-0 opacity-25 transition-transform duration-700 group-hover:scale-110">
                          <ProjectArt kind={p.art} />
                        </div>
                        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink">
                          {p.status}
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                        <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-brass">{p.size}</p>
                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Details</span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:translate-x-1.5">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-12 text-center">
              <Link href="/projects" className="btn-primary">Saare Projects Dekhein</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ Testimonials ============ */}
      <Testimonials />

      {/* ============ CTA band ============ */}
      <section className="relative overflow-hidden bg-forest px-5 py-24 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-[clamp(2.1rem, 5vw, 3.2rem)] font-semibold leading-[1.12] text-cream">
              Site visit free hai. Faisla aapka.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-cream/75">
              Call ya WhatsApp — jo sahi lage. Koi pressure nahi, koi hidden charge nahi.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-brass !px-9 !py-4">Contact Karein</Link>
              <Link href="/stories" className="btn border border-cream/25 text-cream hover:bg-cream/10 !px-9 !py-4">
                Site Stories Dekhein
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
