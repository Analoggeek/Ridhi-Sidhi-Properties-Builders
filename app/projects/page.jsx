import Link from 'next/link';
import { Reveal, SectionHeading, Counter } from '@/components/Reveal';
import MapSection from '@/components/MapSection';
import ProjectsClient from '@/components/ProjectsClient';
import { readDB } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Our Projects — Live & Upcoming Projects in Sri Ganganagar',
  description:
    'Ongoing and upcoming projects by Ridhi Sidhi Properties & Builders — Stone Farmhouse (40x125, coming soon), Ridhi Sidhi Enclave Phase 2 (plots available), Commercial Hub Pari Chowk. With live project map.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const db = await readDB();
  const projects = db.projects || [];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-14 pt-32 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Our Projects</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem, 5.6vw, 5rem)] font-semibold leading-[1.03]">
              What we are building. <span className="text-brass">What we have built.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              Every project runs on quality material, transparent timelines and our personal
              supervision. See our current project locations on the live map below.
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

      {/* Projects grid — live from the admin panel */}
      <section className="px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Portfolio"
            title="Our projects"
            sub="This is a live list — projects are updated from the admin panel."
          />
          <ProjectsClient initialProjects={projects} />

          <Reveal delay={0.3}>
            <div className="card-3d mt-10 p-9">
              <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
                <div>
                  <h3 className="font-display text-[1.55rem] font-semibold">More projects — coming soon</h3>
                  <p className="mt-2 max-w-xl text-[15.5px] leading-relaxed text-ink/68">
                    The live projects map is ready to integrate — share your site data (Google Maps / Mapbox)
                    and your live sites will appear right here on the map.
                  </p>
                </div>
                <Link href="/contact" className="btn-primary shrink-0">Discuss a Project</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Live projects map */}
      <section className="bg-[#efe6d2] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Live Projects Map"
            title="See our sites on the map"
            sub="Click your location — the map shows both your location and our office, with the distance between them."
          />
          <Reveal delay={0.12}>
            <div className="mt-12">
              <MapSection />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {projects.map((p) => (
                <div key={p.id} className="card-3d flex items-center gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.6" /></svg>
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
