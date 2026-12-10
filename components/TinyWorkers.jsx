'use client';

/* Tiny 3D construction workers that roam the site — walking with pauses,
   carrying bricks, pushing a barrow, or digging in place. Deterministic
   pseudo-random placement so SSR and client agree. */

function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const SPRITES = [
  { src: '/images/worker-bricks.png', ar: 362 / 670 }, // carrying bricks — always strolls
  { src: '/images/worker-barrow.png', ar: 622 / 641 }, // pushing wheelbarrow — always strolls
  { src: '/images/worker-dig.png', ar: 555 / 666 }, // shovel — digs in place or strolls
];

export default function TinyWorkers({ count = 3, seed = 1, className = '' }) {
  const workers = Array.from({ length: count }, (_, i) => {
    const s = seed * 17.31 + i * 7.77;
    const sprite = SPRITES[Math.floor(rand(s) * SPRITES.length) % SPRITES.length];
    const digging = sprite.src.includes('dig') && rand(s + 1) > 0.42;
    return {
      key: i,
      sprite,
      digging,
      flip: rand(s + 2) > 0.5,
      h: 40 + rand(s + 3) * 15,
      left: 2 + rand(s + 4) * 84,
      drift: 8 + rand(s + 5) * 15,
      dur: 17 + rand(s + 6) * 17,
      delay: -rand(s + 7) * 18,
    };
  });

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-14 select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {workers.map((w) => (
        <div
          key={w.key}
          className="absolute bottom-1"
          style={{
            left: `${w.left}%`,
            height: w.h,
            width: w.h * w.sprite.ar,
            animation: w.digging
              ? 'tinyDig 1.8s ease-in-out infinite'
              : `tinyStroll ${w.dur}s linear ${w.delay}s infinite, tinyBob 0.62s ease-in-out infinite`,
            ...(w.digging ? {} : { ['--drift']: `${w.drift}vw` }),
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={w.sprite.src}
            alt=""
            className="h-full w-full object-contain drop-shadow-[0_3px_6px_rgba(30,25,18,0.18)]"
            style={{ transform: w.flip ? 'scaleX(-1)' : undefined }}
            draggable="false"
          />
        </div>
      ))}
    </div>
  );
}
