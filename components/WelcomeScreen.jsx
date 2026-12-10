'use client';

/* Welcome screen — shows every time the website is opened (once per full
   page load). A 3D builder character greets the visitor aloud:
   "Welcome to Ridhi Sidhi Properties & Builders", with the same line on
   screen. Autoplay is attempted; if the browser blocks it, the Enter
   button plays the greeting and closes. */

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

let shownThisLoad = false;

export default function WelcomeScreen() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const [open, setOpen] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const audioRef = useRef(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (isAdmin || shownThisLoad) return;
    shownThisLoad = true;
    setOpen(true);

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      const a = audioRef.current;
      if (!a) return;
      a.play()
        .then(() => {
          playedRef.current = true;
          a.addEventListener('ended', () => setOpen(false), { once: true });
          // safety close in case 'ended' never fires
          setTimeout(() => setOpen(false), 6500);
        })
        .catch(() => setAutoplayBlocked(true));
    }, reduced ? 150 : 650);

    return () => clearTimeout(timer);
  }, [isAdmin]);

  const enter = () => {
    const a = audioRef.current;
    if (a && !playedRef.current) {
      a.play().catch(() => {});
      playedRef.current = true;
    }
    setOpen(false);
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} src="/audio/welcome.mp3" preload="auto" />
      <AnimatePresence>
        {open && (
          <motion.div
            key="welcome"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
            onClick={enter}
            className="fixed inset-0 z-[300] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#f6f1e7] px-6 text-center"
          >
            {/* soft backdrop */}
            <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brass/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#2f6df6]/10 blur-3xl" />

            {/* 3D builder character */}
            <motion.div
              initial={{ y: 36, opacity: 0, scale: 0.92 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="builder-sway relative mx-auto w-full max-w-[540px] drop-shadow-[0_28px_60px_rgba(30,40,80,0.25)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/welcome-builder.png"
                  alt="Ridhi Sidhi builder character welcoming you"
                  className="builder-frame frame-rest block h-auto w-full"
                  draggable="false"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/welcome-builder-wave.png"
                  alt=""
                  className="builder-frame frame-wave absolute inset-0 h-full w-full object-contain"
                  draggable="false"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="absolute -right-3 top-2 rounded-2xl rounded-bl-sm border border-ink/8 bg-white/95 px-3.5 py-2 text-[11px] font-semibold text-ink shadow-soft sm:-right-10"
              >
                Namaste! 🙏
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-6"
            >
              <p className="text-[10.5px] font-bold uppercase tracking-[0.42em] text-brassDeep">
                Sri Ganganagar · Rajasthan
              </p>
              <h1 className="mt-3 font-display text-[clamp(1.9rem,5.5vw,3.4rem)] font-semibold leading-[1.06] tracking-tight text-ink">
                Welcome to
                <span className="block text-gradient-brass">Ridhi Sidhi Properties & Builders</span>
              </h1>
              <p className="mt-3 text-[14px] font-medium tracking-wide text-ink-3 sm:text-[15.5px]">
                Building Your Better Tomorrow
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={enter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="btn-brass pointer-events-auto relative mt-8 !px-9 !py-3.5 text-[13.5px]"
            >
              {autoplayBlocked ? 'Tap to Enter' : 'Enter'}
            </motion.button>

            <p className="relative mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-3/60">
              {autoplayBlocked ? 'Sound on for the welcome' : 'Plots · Loans · Turnkey Construction'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
