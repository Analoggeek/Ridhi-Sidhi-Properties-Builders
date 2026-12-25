'use client';

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

export function Reveal({ children, delay = 0, y = 42, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className = '', strength = 10 }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * strength}deg) rotateX(${-py * strength}deg) translateZ(12px)`;
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    el.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
    setTimeout(() => el && (el.style.transition = ''), 700);
  };

  return (
    <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} className={className} style={{ transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  );
}

export function Counter({ to, suffix = '', prefix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const count = useMotionValue(0);
  const spring = useSpring(count, { duration: duration * 1000, bounce: 0.18 });
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v).toLocaleString('en-IN')}${suffix}`);

  useEffect(() => {
    if (inView) count.set(to);
  }, [inView, to, count]);

  return <motion.span ref={ref} className={`tabular-nums ${className}`}>{display}</motion.span>;
}

export function WordReveal({ text, className = '', delay = 0 }) {
  const words = String(text).split(' ');
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom" style={{ paddingBottom: '0.08em' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '115%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, delay: delay + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, sub, center = true, light = false }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <Reveal>
        <p className={`text-[12px] font-bold uppercase tracking-[0.42em] ${light ? 'text-brassLight' : 'text-brass'}`}>
          {eyebrow}
        </p>
      </Reveal>
      {typeof title === 'string' ? (
        <h2 className={`mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.7rem] lg:text-[3.3rem] ${light ? 'text-cream' : 'text-ink'}`}>
          <WordReveal text={title} />
        </h2>
      ) : (
        <Reveal delay={0.08}>
          <h2 className={`mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.7rem] lg:text-[3.3rem] ${light ? 'text-cream' : 'text-ink'}`}>
            {title}
          </h2>
        </Reveal>
      )}
      {sub && (
        <Reveal delay={0.16}>
          <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed sm:mt-5 sm:text-base lg:text-[17px] lg:leading-[1.7] ${center ? 'mx-auto' : ''} ${light ? 'text-cream/70' : 'text-ink/70'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Marquee({ children, speed = 38, className = '' }) {
  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee items-center gap-12" style={{ animationDuration: `${speed}s` }}>
        {children}
        {children}
      </div>
    </div>
  );
}

export function MagneticButton({ children, className = '', as: Tag = 'button', ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 12, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 12, mass: 0.4 });

  const onMouseMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} style={{ x: sx, y: sy }} className="inline-block">
      <Tag className={className} {...props}>
        {children}
      </Tag>
    </motion.div>
  );
}
