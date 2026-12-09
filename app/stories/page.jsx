import { Reveal, SectionHeading } from '@/components/Reveal';
import StoriesFeed from '@/components/StoriesFeed';

export const metadata = {
  title: 'Stories — Site Reels, YouTube & Instagram',
  description:
    'Site stories by Ridhi Sidhi Properties & Builders — watch, like and share YouTube and Instagram reels right on this website. Construction updates, project walkthroughs and behind-the-scenes.',
  alternates: { canonical: '/stories' },
};

export default function StoriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-14 pt-32 text-cream lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-blueprint" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brass/40 bg-brass/10 px-4 py-2">
              <span className="h-2 w-2 animate-pulseDot rounded-full bg-clay" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brassLight">New reels every week</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem, 6vw, 4.6rem)] font-semibold leading-[1.03]">
              Site stories, <span className="text-brass">on your screen.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-[16.5px] leading-[1.9] text-cream/72">
              YouTube and Instagram reels — right on this website. Watch, like and
              share — without going anywhere. A real glimpse of our sites, real progress.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Feed */}
      <section className="px-5 py-14 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Reels & Stories"
            title={<>Latest <span className="text-brass">stories</span></>}
            sub="The builder adds the links himself — you can watch them right here."
          />
          <div className="mt-12">
            <StoriesFeed />
          </div>
        </div>
      </section>
    </>
  );
}
