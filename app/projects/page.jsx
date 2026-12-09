import Link from 'next/link';
import { Reveal, TiltCard, SectionHeading, Counter } from '@/components/Reveal';
import MapSection from '@/components/MapSection';

export const metadata = {
  title: 'Our Projects — Live & Upcoming Projects in Sri Ganganagar',
  description:
    'Ridhi Sidhi Properties & Builders ke ongoing aur upcoming projects — Stone Farmhouse (40x125, coming soon), Ridhi Sidhi Enclave Phase 2 (plots available), Commercial Hub Pari Chowk. Live project map ke saath.',
  alternates: { canonical: '/projects' },
};

/* Server-side seed list (admin se live updates client-side fetch hoti hain) */
const SEED_PROJECTS = [
  {
    id: 'pj-stone-farmhouse',
    title: 'Stone Farmhouse',
    status: 'Coming Soon',
    size: '40 x 125 sq. yard',
    location: 'Sri Ganganagar, Rajasthan',
    description:
      'Private stone-elevation farmhouse with swimming pool, landscaped garden, covered parking and 24x7 security. Peaceful green surroundings — booking interest open.',
    features: ['Swimming Pool', 'Landscaped Garden', 'Covered Parking', 'Stone Elevation', '40 x 125 Plot'],
    featured: true,
    tone: 'forest',
  },
  {
    id: 'pj-ridhi-enclave',
    title: 'Ridhi Sidhi Enclave — Phase 2',
    status: 'Plots Available',
    size: '100 - 200 sq. yard',
    location: 'Near Pari Chowk, Sri Ganganagar',
    description:
      'JDA-approved residential plots with wide roads, underground electrification and park-facing options. Loan assistance available on spot.',
    features: ['JDA Approved', 'Wide Roads', 'Park Facing', 'Loan Assistance'],
    featured: false,
    tone: 'sand',
  },
  {
    id: 'pj-commercial-hub',
    title: 'Commercial Hub, Pari Chowk',
    status: 'Under Construction',
    size: 'Shops 250 - 1200 sq. ft',
    location: 'Pari Chowk, Sri Ganganagar',
    description:
      'High-footfall commercial shops on main road frontage. Structure work in progress — possession targeted soon.',
    features: ['Main Road', 'High Footfall', 'Modern Elevation'],
    featured: false,
    tone: 'clay',
  },
];

const TONES = {
  forest: { grad: 'from-[#24402F] via-[#2e4c39] to-[#31543D]', chip: 'bg-forest text-cream' },
  sand: { grad: 'from-[#B98B4B] via-[#c99a58] to-[#8f6a34]', chip: 'bg-brass text-ink' },
  clay: { grad: 'from-[#A65A3E] via-[#b4674a] to-[#7c3f2a]', chip: 'bg-clay text-cream' },
};

function ProjectVisual({ tone, title, features = [] }) {
  const t = TONES[tone] || TONES.forest;
  return (
    <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${t.grad} sm:h-72`}>
      {/* Architectural line art */}
      <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full opacity-25">
        <g stroke="#F7F2E8" strokeWidth="1.6" fill="none">
          <path d="M40 200h320" />
          <path d="M90 200v-70l60-46 60 46v70" />
          <path d="M130 200v-38h40v38" />
          <rect x="240" y="140" width="70" height="60" />
          <path d="M255 140v-22h40v22" />
          <circle cx="330" cy="176" r="16" />
          <path d="M322 176h16M330 168v16" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      <div className="absolute left-5 top-5">
        <span className="rounded-full border border-cream/30 bg-ink/35 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-cream backdrop-blur-md">
          {title}
        </span>
      </div>
      {features.length > 0 && (
        <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
          {features.slice(0, 3).map((f) => (
            <span key={f} className="rounded-full bg-cream/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-md">
              {f}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-20 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 top-4 h-[24rem] w-[24rem] rounded-full bg-brass/22 blur-[110px]" />
          <div className="absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-forest/45 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Our Projects</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem, 6vw, 4.6rem)] font-semibold leading-[1.03]">
              Jo ban rahe hain. <span className="text-gradient-brass">Jo ban chuke hain.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              Har project mein — quality material, transparent timeline aur hamari personal
              supervision. Neeche live map par hamare current projects ki location dekhein.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="font-display text-4xl font-semibold text-brassLight"><Counter to={18} suffix="+" /></p>
                <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.24em] text-cream/55">Projects Delivered</p>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold text-brassLight"><Counter to={4} suffix="" /></p>
                <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.24em] text-cream/55">Ongoing Sites</p>
              </div>
              <div>
                <p className="font-display text-4xl font-semibold text-brassLight"><Counter to={250} suffix="+" /></p>
                <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.24em] text-cream/55">Happy Families</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects grid */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Portfolio"
            title={<>Hamare <span className="text-gradient-brass">projects</span></>}
            sub="Admin panel se projects update hote rahenge — ye live list hai."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {SEED_PROJECTS.map((p, i) => {
              const t = TONES[p.tone] || TONES.forest;
              return (
                <Reveal key={p.id} delay={i * 0.1}>
                  <TiltCard strength={8}>
                    <article className="card-3d group h-full overflow-hidden">
                      <ProjectVisual tone={p.tone} title={p.title} features={p.features} />
                      <div className="p-8">
                        <div className="flex items-center justify-between gap-3">
                          <span className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ${t.chip}`}>
                            {p.status}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">{p.size}</span>
                        </div>
                        <h2 className="mt-4 font-display text-[1.55rem] font-semibold leading-snug">{p.title}</h2>
                        <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">{p.location}</p>
                        <p className="mt-4 text-[14px] leading-relaxed text-ink/68">{p.description}</p>

                        {p.features.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {p.features.map((f) => (
                              <span key={f} className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink/65">
                                {f}
                              </span>
                            ))}
                          </div>
                        )}

                        <a
                          href={`https://wa.me/917454077778?text=${encodeURIComponent(`Namaste! Mujhe "${p.title}" ke baare mein jaankari chahiye.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn mt-7 w-full border border-ink/15 py-3.5 text-[13px] font-bold text-ink hover:border-brass hover:bg-brass/10"
                        >
                          Enquire Now
                        </a>
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <div className="card-3d mt-10 p-9">
              <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
                <div>
                  <h3 className="font-display text-[1.55rem] font-semibold">Aur bhi projects — jald aa rahe hain</h3>
                  <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ink/68">
                    Live projects map integration ke liye taiyar hai — jaise hi aap Google Maps /
                    Mapbox se apne live sites ka data denge, wo yahin map par dikhne lagenge.
                  </p>
                </div>
                <Link href="/contact" className="btn-primary shrink-0">Discuss a Project</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Live projects map */}
      <section className="bg-[#efe6d2] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Live Projects Map"
            title="Map par dekhiye hamare sites"
            sub="Apni location par click karein — map par aapki aur hamari office dono ki location dikh jayegi."
          />
          <Reveal delay={0.12}>
            <div className="mt-12">
              <MapSection />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {SEED_PROJECTS.map((p) => (
                <div key={p.id} className="card-3d flex items-center gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-ink">{p.title}</p>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">{p.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
