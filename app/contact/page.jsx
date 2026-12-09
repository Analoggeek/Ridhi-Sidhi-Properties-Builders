import { Reveal, SectionHeading, Counter } from '@/components/Reveal';
import MapSection from '@/components/MapSection';

export const metadata = {
  title: 'Contact Us — Mail, WhatsApp & Location',
  description:
    'Ridhi Sidhi Properties & Builders se contact karein — email karein ya WhatsApp par baat karein. Sudhir Goswami +91 7454077778, Kuldeep Godara +91 8239000098. Office: C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar, Rajasthan 335001.',
  alternates: { canonical: '/contact' },
};

const EMAIL = 'ridhisidhiproperties@gmail.com';
const WA1 = '7454077778'; // Sudhir Goswami
const WA2 = '8239000098'; // Kuldeep Godara

const mailSubject = 'Enquiry — Ridhi Sidhi Properties & Builders';
const mailBody = `Namaste,

Mujhe aapki services ke baare mein jaankari chahiye.

Naam:
Mobile:
Requirement (Plot / Loan / Construction / Other):

Dhanyavaad!`;
const waText = encodeURIComponent('Namaste! Mujhe Ridhi Sidhi Properties & Builders ki services ke baare mein jaankari chahiye.');

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-16 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[24rem] w-[24rem] rounded-full bg-brass/22 blur-[110px]" />
          <div className="absolute -left-24 bottom-0 h-[20rem] w-[20rem] rounded-full bg-forest/45 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-brassLight">Contact Us</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem, 6vw, 4.4rem)] font-semibold leading-[1.03]">
              Ek click. <span className="text-gradient-brass">Baat shuru.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.85] text-cream/72">
              Do tarike — jo aapko sahi lage. Mail karein ya seedha WhatsApp par message karein.
              Hamari team jaldi se jaldi reply karegi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ Two big options: Mail / WhatsApp ============ */}
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* MAIL CARD */}
            <Reveal>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`}
                className="card-3d group block h-full overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[#B98B4B] via-[#c99a58] to-[#8f6a34]">
                  <svg viewBox="0 0 400 160" className="absolute inset-0 h-full w-full opacity-25">
                    <g stroke="#F7F2E8" strokeWidth="2.2" fill="none">
                      <rect x="130" y="42" width="140" height="86" rx="10" />
                      <path d="m130 52 70 48 70-48" />
                    </g>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-cream/40 bg-cream/15 text-cream backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/></svg>
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
                </div>
                <div className="p-9">
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-brass">Option 1</p>
                  <h2 className="mt-3 font-display text-[1.9rem] font-semibold leading-tight">Mail Karein</h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/68">
                    Click karte hi aapka mail app khulega — hamari mail id already filled.
                    Detail mein apni requirement likhein, hum reply karenge.
                  </p>
                  <div className="mt-6 flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/60 px-5 py-4">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-brass"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/></svg>
                    <span className="break-all text-[13.5px] font-semibold text-ink">{EMAIL}</span>
                  </div>
                  <span className="btn-primary mt-7 w-full">
                    Mail App Kholein
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </span>
                </div>
              </a>
            </Reveal>

            {/* WHATSAPP CARD */}
            <Reveal delay={0.1}>
              <a
                href={`https://wa.me/91${WA1}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card-3d group block h-full overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[#128C4B] via-[#20b358] to-[#25D366]">
                  <svg viewBox="0 0 400 160" className="absolute inset-0 h-full w-full opacity-20">
                    <g stroke="#fff" strokeWidth="2.2" fill="none">
                      <path d="M155 45c-14 0-26 12-26 26 0 6 2 11 5 15l-6 22 23-6c4 2 8 4 13 4 14 0 26-12 26-26s-12-25-26-25z" />
                      <path d="M158 70c1 3 5 8 9 10 3 1 6 1 7-1 1-3-1-5-3-7-1-1-2-3-1-4 1-2 3-2 4-1 1 1 3 4 3 5" />
                    </g>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                      <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                </div>
                <div className="p-9">
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#128C4B]">Option 2</p>
                  <h2 className="mt-3 font-display text-[1.9rem] font-semibold leading-tight">WhatsApp Chat</h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/68">
                    Click karte hi WhatsApp chat khulega — hamare builder ke number par.
                    Turant jawab, bina kisi wait ke.
                  </p>
                  <div className="mt-6 space-y-2.5">
                    <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/60 px-5 py-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-cream">SG</span>
                      <div>
                        <p className="text-[13px] font-bold text-ink">Sudhir Goswami</p>
                        <p className="text-[12px] font-semibold text-ink/60">+91 {WA1}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/60 px-5 py-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass text-[11px] font-bold text-ink">KG</span>
                      <div>
                        <p className="text-[13px] font-bold text-ink">Kuldeep Godara</p>
                        <p className="text-[12px] font-semibold text-ink/60">+91 {WA2}</p>
                      </div>
                    </div>
                  </div>
                  <span className="btn mt-7 w-full bg-[#25D366] py-4 text-[15px] font-bold text-white shadow-soft hover:brightness-110">
                    WhatsApp Chat Kholein
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="transition-transform duration-300 group-hover:translate-x-1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact info strip */}
      <section className="bg-[#efe6d2] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Office Details"
            title="Yahan mil sakte hain"
            sub="Office timing: Mon – Sat, 9:30 AM se 7:30 PM. Visit se pehle call kar lein."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Office Address',
                value: ['C-12, Ridhi Sidhi 2nd,', 'near Pari Chowk,', 'Sri Ganganagar,', 'Rajasthan 335001'],
                icon: <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
              },
              {
                label: 'Phone Numbers',
                value: ['Sudhir: +91 7454077778', 'Kuldeep: +91 8239000098'],
                icon: <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z"/></svg>,
              },
              {
                label: 'Email',
                value: [EMAIL],
                icon: <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/></svg>,
              },
              {
                label: 'GSTIN',
                value: ['08APRPG2966F1ZK'],
                icon: <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/></svg>,
              },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <div className="card-3d h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-brassLight">
                    {c.icon}
                  </div>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.26em] text-brass">{c.label}</p>
                  {c.value.map((v) => (
                    <p key={v} className="mt-1.5 text-[13.5px] font-semibold leading-relaxed text-ink">{v}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map with location */}
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Location"
            title="Aap kahan hain, hum kahan hain"
            sub="'Meri Location' par click karein — aapki location map par aa jayegi aur aapko hamari office ka distance bhi dikhega."
          />
          <Reveal delay={0.12}>
            <div className="mt-12">
              <MapSection />
            </div>
          </Reveal>

          {/* quick contact buttons */}
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href={`tel:+91${WA1}`} className="btn-primary !px-8 !py-4">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z"/></svg>
                Call: +91 7454077778
              </a>
              <a href={`tel:+91${WA2}`} className="btn-ghost !px-8 !py-4">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z"/></svg>
                Call: +91 8239000098
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
