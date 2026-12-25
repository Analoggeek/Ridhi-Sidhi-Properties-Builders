import Link from 'next/link';
import { Reveal, TiltCard, SectionHeading, Marquee } from '@/components/Reveal';
import TinyWorkers from '@/components/TinyWorkers';

export const metadata = {
  title: 'Services — Plot, Loan, Construction & Property Dealing',
  description:
    'Complete services by Ridhi Sidhi Properties & Builders: plot purchase & registry, plot/home loan assistance, turnkey construction, renovation, interior, property dealing and legal documentation — Sri Ganganagar, Rajasthan.',
  alternates: { canonical: '/services' },
};

const SERVICES = [
  {
    id: 'plot',
    title: 'Plot Purchase & Registry',
    short: 'Verified plots, clear titles, complete registry support.',
    desc: 'Verified residential, commercial and agricultural plots in and around Sri Ganganagar. Every property is legally checked (search report, mutation status, encumbrance check) — then complete registry support. You just choose the plot, we handle the rest.',
    points: ['Legal title verification', 'Search report & mutation check', 'Registry & stamp duty support', 'Loan-ready documentation', 'Negotiation & deal closure'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/></svg>
    ),
  },
  {
    id: 'loan',
    title: 'Plot / Home Loan Assistance',
    short: 'Top banks, fastest approval, full documentation help.',
    desc: 'Buying a plot or building a home — we take the loan pressure off you. Tie-ups with leading banks and NBFCs, the right lender selection, file processing and approval follow-up — all handled. The best plan for your EMI budget.',
    points: ['Bank & NBFC tie-ups', 'Eligibility check in 24 hours', 'Documentation & valuation', 'Approval follow-up till disbursal', 'Balance transfer support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h4"/><circle cx="17" cy="15" r="1.4"/></svg>
    ),
  },
  {
    id: 'construction',
    title: 'Turnkey Construction',
    short: 'Foundation to finish — fixed timeline, transparent costing.',
    desc: 'Residential homes, farmhouses or commercial construction — complete turnkey. Architectural drawing, structure, plumbing, electrical, flooring and finishing — one contract, one team. Weekly progress reports and site photos on your phone.',
    points: ['Architectural & structural design', 'Branded material (UltraTech, Tata Steel, Astral, Finolex)', 'Weekly site updates', 'Fixed timeline commitment', '1-year post-delivery support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M4 21V10l8-6 8 6v11"/><path d="M9 21v-7h6v7"/><path d="M2 10h20"/><path d="M12 3v3"/></svg>
    ),
  },
  {
    id: 'renovation',
    title: 'Renovation & Interior',
    short: 'A new look for the old home — modular to complete makeover.',
    desc: 'Home renovation, or complete interiors for a new home — modular kitchen, wardrobes, false ceiling, lighting, flooring and painting. From design to execution, within budget.',
    points: ['Modular kitchen & wardrobes', 'False ceiling & lighting', 'Flooring, tiles & painting', 'Space planning & 3D views', 'Budget-friendly packages'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M12 3 4 9v12h16V9l-8-6z"/><path d="M9 21v-8h6v8"/><path d="M4 9h16"/><path d="M12 12v3"/></svg>
    ),
  },
  {
    id: 'dealing',
    title: 'Property Dealing',
    short: 'Buy, sell or rent — the right price, the right time, the right party.',
    desc: 'Residential plots, builder floors, kothis, commercial shops, agricultural land — buying or selling. Our local network and market knowledge get you the best value. Tenant screening for rental properties as well.',
    points: ['Residential & commercial deals', 'Agricultural land transactions', 'Rental & tenant services', 'Market valuation guidance', 'NRI client support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M8 11h6M11 8v6"/></svg>
    ),
  },
  {
    id: 'legal',
    title: 'Legal & Documentation',
    short: 'Registry, mutation, NOC, POA — every document in expert hands.',
    desc: 'Checking and preparing every property document. Registry, mutation, NA/NOC approvals, power of attorney, will and partition documents — with an experienced legal team, without the usual confusion.',
    points: ['Title search & opinion', 'Registry & mutation filing', 'NA / NOC approvals', 'Power of Attorney drafting', 'Succession & partition support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/><circle cx="9" cy="6" r="0.5"/></svg>
    ),
  },
];

const PROCESS = [
  { step: '01', title: 'Discussion & Requirement', desc: 'Understanding your needs, budget and timeline — with zero pressure.' },
  { step: '02', title: 'Options & Site Visit', desc: 'Showing verified options and arranging a free site visit.' },
  { step: '03', title: 'Documentation & Loan', desc: 'Legal checks, agreement, registry and loan processing — in parallel.' },
  { step: '04', title: 'Execution & Delivery', desc: 'Regular updates and quality checks during construction and possession.' },
];

const BRANDS = [
  { name: 'UltraTech Cement', logo: '/brands/ultratech.png' },
  { name: 'Tata Steel', logo: '/brands/tatasteel.png' },
  { name: 'Astral Pipes', logo: '/brands/astral.png' },
  { name: 'Jaquar', logo: '/brands/jaquar.png' },
  { name: 'Finolex Pipes', logo: '/brands/finolex.png' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-14 pt-32 text-cream lg:px-8">
        <TinyWorkers count={2} seed={9} />
        <div className="pointer-events-none absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">What We Do</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem, 5.6vw, 5rem)] font-semibold leading-[1.03]">
              Every property service <span className="text-brass">under one roof</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              Looking for a plot, a loan, a home to build or a property to sell —
              the Ridhi Sidhi team stands with you at every step. One firm, the complete solution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services detail */}
      <section className="px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={0.05}>
              <TiltCard strength={4}>
                <div id={s.id} className={`card-3d scroll-mt-28 overflow-hidden ${i % 2 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`grid gap-8 p-8 sm:p-11 lg:grid-cols-[1.15fr_1fr] lg:gap-14 ${i % 2 ? 'lg:[direction:rtl]' : ''}`}>
                    <div className="[direction:ltr]">
                      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-ink text-brassLight">
                        {s.icon}
                      </div>
                      <h2 className="mt-6 font-display text-[1.85rem] font-semibold leading-tight sm:text-[2.15rem]">
                        {s.title}
                      </h2>
                      <p className="mt-4 text-[15px] leading-[1.9] text-ink/72">{s.desc}</p>
                      <a
                        href={`https://wa.me/917454077778?text=${encodeURIComponent(`Hello! I would like to know more about "${s.title}".`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-7"
                      >
                        Ask About This Service
                      </a>
                    </div>

                    <div className="[direction:ltr]">
                      <div className="h-full rounded-2xl border border-ink/10 bg-gradient-to-b from-white/80 to-cream/60 p-7">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brass">What you get</p>
                        <ul className="mt-5 space-y-3.5">
                          {s.points.map((p) => (
                            <li key={p} className="flex items-start gap-3">
                              <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round"><path d="m5 13 4 4L19 7"/></svg>
                              </span>
                              <span className="text-[14px] font-medium leading-relaxed text-ink/82">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="overflow-hidden bg-forest px-5 py-16 text-cream sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Work"
            title={<>Simple process, <span className="text-brass">zero stress</span></>}
            light
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.09}>
                <div className="relative h-full rounded-3xl border border-white/12 bg-white/[0.07] p-7 backdrop-blur-sm">
                  <span className="font-display text-[2.6rem] font-semibold leading-none text-brassLight/85">{p.step}</span>
                  <h3 className="mt-4 font-display text-[1.35rem] font-semibold">{p.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-cream/70">{p.desc}</p>
                  {i < 3 && (
                    <svg className="absolute -right-3 top-10 hidden text-brass/50 lg:block" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="bg-[#efe6d2] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Material Partners"
            title={<>We use <span className="text-brass">the very best</span></>}
            sub="Certified, branded material in every construction — quality we never compromise on."
          />
          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {BRANDS.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.07}>
                <div className="card-3d group flex h-32 items-center justify-center overflow-hidden p-6">
                  <img
                    src={b.logo}
                    alt={`${b.name} — material partner of Ridhi Sidhi Properties & Builders`}
                    className="max-h-16 w-auto max-w-[140px] object-contain transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="card-3d mt-12 p-9 text-center">
              <p className="font-display text-[1.45rem] font-semibold leading-relaxed">
                "An account of every brick, a certificate for every steel bar — you will get it all."
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.26em] text-brass">— Our quality promise</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEO content block */}
      <section className="px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Why Ridhi Sidhi"
            title="The right partner for property in Sri Ganganagar"
          />
          <Reveal delay={0.12}>
            <div className="prose-lg mt-10 space-y-5 text-[15px] leading-[1.95] text-ink/72">
              <p>
                Property demand in Sri Ganganagar and the Ganganagar district is growing fast —
                whether it is residential plots, commercial shops or agricultural land. In the middle of this growth,
                the biggest challenge is a <strong className="text-ink">trustworthy deal</strong> and
                <strong className="text-ink"> clean documentation</strong>. Ridhi Sidhi Properties & Builders
                has been working on exactly this since 2014 — with legal verification, loan assistance and quality construction.
              </p>
              <p>
                Our specialty is end-to-end support: you tell us the requirement, we show verified options,
                arrange the site visit, process the loan file and complete the registry
                — and if you want to build a home, we handle turnkey construction too. We use brands like UltraTech cement,
                Tata Steel, Astral pipes, Jaquar bathware and Finolex pipes,
                so your home stays strong for years.
              </p>
              <p>
                Our office is at Pari Chowk, Sri Ganganagar — you can visit us any time.
                Sudhir Goswami (7454077778) handles construction and execution, and Kuldeep Godara
                (8239000098) handles property deals, loans and legal documentation. One call, and your property
                journey begins.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary !px-9 !py-4">Book a Free Consultation</Link>
              <Link href="/projects" className="btn-ghost !px-9 !py-4">View Projects</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
