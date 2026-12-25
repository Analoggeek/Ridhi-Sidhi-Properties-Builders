'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Reveal, TiltCard } from './Reveal';

const TONES = {
  forest: { grad: 'from-[#24402F] via-[#2e4c39] to-[#31543D]', chip: 'bg-forest text-cream' },
  sand: { grad: 'from-[#B98B4B] via-[#c99a58] to-[#8f6a34]', chip: 'bg-brass text-ink' },
  clay: { grad: 'from-[#A65A3E] via-[#b4674a] to-[#7c3f2a]', chip: 'bg-clay text-cream' },
};

function ProjectVisual({ tone, title, features = [], image }) {
  const t = TONES[tone] || TONES.forest;
  return (
    <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${t.grad} sm:h-72`}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
          loading="lazy"
        />
      ) : (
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
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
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

function ProjectCard({ p, i }) {
  const pathname = usePathname();
  /* Map Projects page ke andar hai — homepage se click ho to /projects#platinum-map par bhejo */
  const mapHref = pathname === '/projects' ? '#platinum-map' : '/projects#platinum-map';
  const t = TONES[p.tone] || TONES.forest;
  return (
    <Reveal delay={i * 0.1}>
      <TiltCard strength={8}>
        <article className="card-3d group h-full overflow-hidden">
          <ProjectVisual tone={p.tone} title={p.title} features={p.features || []} image={p.image} />
          <div className="p-8">
            <div className="flex items-center justify-between gap-3">
              <span className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ${t.chip}`}>
                {p.status}
              </span>
              {p.size && <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">{p.size}</span>}
            </div>
            <h2 className="mt-4 font-display text-[1.65rem] font-semibold leading-snug">{p.title}</h2>
            <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">{p.location}</p>
            {p.description && <p className="mt-4 text-[15px] leading-[1.65] text-ink/68">{p.description}</p>}

            {(p.features || []).length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.features.map((f) => (
                  <span key={f} className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink/65">
                    {f}
                  </span>
                ))}
              </div>
            )}

            {(p.id === 'pj-ridhi-enclave' || /enclave/i.test(p.title || '')) && (
              <a href={mapHref} className="btn-brass mt-7 w-full py-4 text-[14px] font-bold">
                🗺️ Platinum Plot Map Dekho
              </a>
            )}
            <a
              href={`https://wa.me/917454077778?text=${encodeURIComponent(`Hello! I would like to know more about "${p.title}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-4 w-full border border-ink/15 py-4 text-[14px] font-bold text-ink hover:border-brass hover:bg-brass/10"
            >
              Enquire Now
            </a>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export default function ProjectsClient({ initialProjects = [], limit = 0 }) {
  const [projects, setProjects] = useState(limit > 0 ? initialProjects.slice(0, limit) : initialProjects);

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.projects) && d.projects.length > 0) {
          setProjects(limit > 0 ? d.projects.slice(0, limit) : d.projects);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-3">
      {projects.map((p, i) => (
        <ProjectCard key={p.id || i} p={p} i={i} />
      ))}
    </div>
  );
}
