import Link from 'next/link';
import { Reveal, TiltCard, SectionHeading, Marquee } from '@/components/Reveal';

export const metadata = {
  title: 'Services — Plot, Loan, Construction & Property Dealing',
  description:
    'Ridhi Sidhi Properties & Builders ki complete services: plot purchase & registry, plot/home loan assistance, turnkey construction, renovation, interior, property dealing aur legal documentation — Sri Ganganagar, Rajasthan.',
  alternates: { canonical: '/services' },
};

const SERVICES = [
  {
    id: 'plot',
    title: 'Plot Purchase & Registry',
    short: 'Verified plots, clear titles, complete registry support.',
    desc: 'Sri Ganganagar aur aas-paas ke verified residential, commercial aur agricultural plots. Har property ki legal jaanch (search report, mutation status, encumbrance check) — phir registry tak complete support. Aap sirf plot pasand kijiye, baaki sab hum.',
    points: ['Legal title verification', 'Search report & mutation check', 'Registry & stamp duty support', 'Loan-ready documentation', 'Negotiation & deal closure'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/></svg>
    ),
  },
  {
    id: 'loan',
    title: 'Plot / Home Loan Assistance',
    short: 'Top banks, fastest approval, full documentation help.',
    desc: 'Plot kharidna ho ya ghar banana — loan ki tension hum lete hain. Leading banks aur NBFCs ke saath tie-ups, sahi lender ki selection, file processing aur approval follow-up — sab kuch handled. Aapke EMI budget ke hisaab se best plan.',
    points: ['Bank & NBFC tie-ups', 'Eligibility check in 24 hours', 'Documentation & valuation', 'Approval follow-up till disbursal', 'Balance transfer support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h4"/><circle cx="17" cy="15" r="1.4"/></svg>
    ),
  },
  {
    id: 'construction',
    title: 'Turnkey Construction',
    short: 'Foundation se finish tak — fixed timeline, transparent costing.',
    desc: 'Residential ghar, farmhouse, ya commercial construction — complete turnkey. Architectural drawing, structure, plumbing, electrical, flooring aur finishing — ek hi contract, ek hi team. Weekly progress reports aur site photos aapke phone par.',
    points: ['Architectural & structural design', 'Branded material (UltraTech, Tata Steel, Astral, Finolex)', 'Weekly site updates', 'Fixed timeline commitment', '1-year post-delivery support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M4 21V10l8-6 8 6v11"/><path d="M9 21v-7h6v7"/><path d="M2 10h20"/><path d="M12 3v3"/></svg>
    ),
  },
  {
    id: 'renovation',
    title: 'Renovation & Interior',
    short: 'Purane ghar ko naya avatar — modular to complete makeover.',
    desc: 'Ghar ka renovation, ya naye ghar ka complete interior — modular kitchen, wardrobes, false ceiling, lighting, flooring aur painting. Design se execution tak, budget ke andar.',
    points: ['Modular kitchen & wardrobes', 'False ceiling & lighting', 'Flooring, tiles & painting', 'Space planning & 3D views', 'Budget-friendly packages'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M12 3 4 9v12h16V9l-8-6z"/><path d="M9 21v-8h6v8"/><path d="M4 9h16"/><path d="M12 12v3"/></svg>
    ),
  },
  {
    id: 'dealing',
    title: 'Property Dealing',
    short: 'Buy, sell ya rent — sahi daam, sahi time, sahi party.',
    desc: 'Residential plots, builder floors, kothe, commercial shops, agricultural land — kharidna ho ya bechna ho. Hamari local network aur market knowledge se aapko best value milti hai. Rental properties ke liye tenant screening bhi.',
    points: ['Residential & commercial deals', 'Agricultural land transactions', 'Rental & tenant services', 'Market valuation guidance', 'NRI client support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M8 11h6M11 8v6"/></svg>
    ),
  },
  {
    id: 'legal',
    title: 'Legal & Documentation',
    short: 'Registry, mutation, NOC, POA — har kaagaz expert haathon mein.',
    desc: 'Property ke har kaagaz ki jaanch aur taiyari. Registry, mutation (intikal), NA/NOC approvals, power of attorney, will aur partition documents — experienced legal team ke saath, without the usual confusion.',
    points: ['Title search & opinion', 'Registry & mutation filing', 'NA / NOC approvals', 'Power of Attorney drafting', 'Succession & partition support'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/><circle cx="9" cy="6" r="0.5"/></svg>
    ),
  },
];

const PROCESS = [
  { step: '01', title: 'Baithak & Requirement', desc: 'Aapki zaroorat, budget aur timeline samajhna — bina kisi pressure ke.' },
  { step: '02', title: 'Options & Site Visit', desc: 'Verified options dikhana aur free site visit arrange karna.' },
  { step: '03', title: 'Documentation & Loan', desc: 'Legal jaanch, agreement, registry aur loan processing — parallel mein.' },
  { step: '04', title: 'Execution & Delivery', desc: 'Construction/possession ke dauran regular updates aur quality checks.' },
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
      <section className="relative overflow-hidden bg-ink px-5 pb-20 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[26rem] w-[26rem] rounded-full bg-brass/20 blur-[110px]" />
          <div className="absolute -left-20 bottom-0 h-[20rem] w-[20rem] rounded-full bg-forest/45 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">What We Do</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem, 6vw, 4.6rem)] font-semibold leading-[1.03]">
              Property ki duniya ki <span className="text-gradient-brass">har service</span> — ek hi jagah.
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              Plot dhoondhna ho, loan karana ho, ghar banana ho ya property bechni ho —
              Ridhi Sidhi ki team har step par aapke saath hai. Ek firm, poora solution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services detail */}
      <section className="px-5 py-24 lg:px-8">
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
                        href={`https://wa.me/917454077778?text=${encodeURIComponent(`Namaste! Mujhe "${s.title}" ke baare mein jaankari chahiye.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-7"
                      >
                        Is Service Ke Baare Mein Poochhein
                      </a>
                    </div>

                    <div className="[direction:ltr]">
                      <div className="h-full rounded-2xl border border-ink/10 bg-gradient-to-b from-white/80 to-cream/60 p-7">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brass">Isme kya milta hai</p>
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
      <section className="overflow-hidden bg-forest px-5 py-24 text-cream lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Work"
            title={<>Simple process, <span className="text-gradient-brass">zero stress</span></>}
            light
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.09}>
                <div className="relative h-full rounded-3xl border border-white/12 bg-white/[0.07] p-7 backdrop-blur-sm">
                  <span className="font-display text-[2.6rem] font-semibold leading-none text-brassLight/85">{p.step}</span>
                  <h3 className="mt-4 font-display text-[1.25rem] font-semibold">{p.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-cream/70">{p.desc}</p>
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
      <section className="bg-[#efe6d2] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Material Partners"
            title={<>Hum use karte hain <span className="text-gradient-brass">sabse behtar</span></>}
            sub="Har construction mein certified, branded material — quality jisme compromise nahi hota."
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
                "Har eent ka hisaab, har sariya ka certificate — aapko milega."
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.26em] text-brass">— Our quality promise</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEO content block */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Why Ridhi Sidhi"
            title="Sri Ganganagar mein property ke liye sahi partner"
          />
          <Reveal delay={0.12}>
            <div className="prose-lg mt-10 space-y-5 text-[15px] leading-[1.95] text-ink/72">
              <p>
                Sri Ganganagar aur Ganganagar district mein property ki demand tezi se badh rahi hai —
                chahe residential plots hon, commercial shops ya agricultural land. Is growth ke beech
                sabse badi chunauti hai <strong className="text-ink">bharosemand deal</strong> aur
                <strong className="text-ink"> clean documentation</strong>. Ridhi Sidhi Properties & Builders
                2014 se isi kaam mein lage hain — legal verification, loan assistance aur quality construction ke saath.
              </p>
              <p>
                Hamari speciality hai end-to-end support: aap requirement batate hain, hum verified options
                dikhate hain, site visit arrange karte hain, loan file process karte hain, registry karate hain
                — aur agar ghar banana hai, toh turnkey construction bhi hum sambhalte hain. UltraTech cement,
                Tata steel, Astral pipes, Jaquar bathware aur Finolex pipes jaise brands ka use karte hain,
                taaki aapka ghar saalon tak mazboot rahe.
              </p>
              <p>
                Pari Chowk, Sri Ganganagar mein hamara office hai — aap kabhi bhi milne aa sakte hain.
                Sudhir Goswami ji (7454077778) construction aur execution sambhalte hain, aur Kuldeep Godara ji
                (8239000098) property deals, loans aur legal documentation. Ek call, aur aapki property ki
                journey shuru.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary !px-9 !py-4">Free Consultation Book Karein</Link>
              <Link href="/projects" className="btn-ghost !px-9 !py-4">Projects Dekhein</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
