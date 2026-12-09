import { Reveal, SectionHeading } from '@/components/Reveal';
import StoriesFeed from '@/components/StoriesFeed';

export const metadata = {
  title: 'Stories — Site Reels, YouTube & Instagram',
  description:
    'Ridhi Sidhi Properties & Builders ki site stories — YouTube aur Instagram reels seedhi is website par dekhein, like karein aur share karein. Construction updates, project walkthroughs aur behind-the-scenes.',
  alternates: { canonical: '/stories' },
};

export default function StoriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-20 pt-40 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-10 top-0 h-[24rem] w-[24rem] rounded-full bg-clay/30 blur-[110px]" />
          <div className="absolute -left-20 bottom-0 h-[22rem] w-[22rem] rounded-full bg-forest/50 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brass/40 bg-brass/10 px-4 py-2">
              <span className="h-2 w-2 animate-pulseDot rounded-full bg-clay" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brassLight">New reels har hafte</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem, 6vw, 4.6rem)] font-semibold leading-[1.03]">
              Site ki kahaniyan, <span className="text-gradient-brass">aapki screen par.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              YouTube aur Instagram ki reels — seedhi isi website par. Dekhein, like karein,
              share karein — bina kahin gaye. Hamari site ki asli jhalaki, asli progress.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Feed */}
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Reels & Stories"
            title={<>Abhi <span className="text-gradient-brass">trending</span></>}
            sub="Builder khud links yahan paste karte hain — aap yahin dekh sakte hain."
          />
          <div className="mt-12">
            <StoriesFeed />
          </div>
        </div>
      </section>
    </>
  );
}
