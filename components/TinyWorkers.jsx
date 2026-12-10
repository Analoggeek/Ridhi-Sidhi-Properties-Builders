'use client';

/* Tiny wandering construction workers — small vector sprites that stroll
   across a section's bottom edge carrying bricks / pipes / a wheelbarrow.
   Deterministic pseudo-random placement so SSR and client agree. */

function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/* --- Sprites (flat vector, ~2-tone shading) --- */
function BrickCarrier() {
  return (
    <svg viewBox="0 0 44 44" className="h-full w-full" aria-hidden="true">
      {/* bricks on shoulder */}
      <rect x="16" y="8" width="12" height="5" rx="1.2" fill="#c7502e" />
      <rect x="16" y="13.4" width="12" height="5" rx="1.2" fill="#d9663c" />
      <rect x="16" y="18.8" width="12" height="5" rx="1.2" fill="#c7502e" />
      {/* helmet */}
      <path d="M22 12.5 a6 6 0 0 1 11.8 0 z" fill="#eab63c" transform="translate(-6,0)" />
      <rect x="14.6" y="12" width="13.6" height="2.6" rx="1.3" fill="#d9a22e" />
      {/* head */}
      <circle cx="21.4" cy="16.4" r="3.6" fill="#d99a6c" />
      {/* body + vest */}
      <rect x="17" y="19.6" width="9" height="11" rx="3" fill="#2f6df6" />
      <rect x="17" y="21.6" width="9" height="2.2" rx="1" fill="#f2f2f2" opacity=".85" />
      {/* arm up to bricks */}
      <path d="M25.6 22 q4 -2 4 -6" stroke="#d99a6c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* legs */}
      <rect x="18" y="30.2" width="3.2" height="8.4" rx="1.5" fill="#2b2b33" />
      <rect x="21.8" y="30.2" width="3.2" height="8.4" rx="1.5" fill="#3a3a46" />
      <rect x="17.2" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
      <rect x="21.2" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
    </svg>
  );
}

function PipeCarrier() {
  return (
    <svg viewBox="0 0 44 44" className="h-full w-full" aria-hidden="true">
      {/* pipe on shoulder */}
      <rect x="8" y="11" width="30" height="4.4" rx="2.2" fill="#8d99a8" />
      <rect x="8" y="11" width="30" height="1.8" rx="0.9" fill="#b4c0cc" />
      {/* helmet */}
      <path d="M22 12 a5.6 5.6 0 0 1 11 0 z" fill="#eab63c" transform="translate(-5.4,0)" />
      <rect x="15" y="11.6" width="12.6" height="2.4" rx="1.2" fill="#d9a22e" />
      {/* head */}
      <circle cx="21.2" cy="15.8" r="3.4" fill="#d99a6c" />
      {/* body + vest */}
      <rect x="16.8" y="19" width="8.8" height="11.2" rx="3" fill="#f0a840" />
      <rect x="16.8" y="21.2" width="8.8" height="2.1" rx="1" fill="#fff" opacity=".8" />
      {/* arm over pipe */}
      <path d="M25 21 q4 -3 3.4 -7.4" stroke="#d99a6c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* legs mid-stride */}
      <rect x="17.6" y="30" width="3.2" height="8.6" rx="1.5" fill="#2b2b33" transform="rotate(6 19 34)" />
      <rect x="21.8" y="30" width="3.2" height="8.6" rx="1.5" fill="#3a3a46" transform="rotate(-7 23 34)" />
      <rect x="16.6" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
      <rect x="21.6" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
    </svg>
  );
}

function BarrowPusher() {
  return (
    <svg viewBox="0 0 56 44" className="h-full w-full" aria-hidden="true">
      {/* wheelbarrow */}
      <path d="M30 22 h14 l-2.4 7 h-9.2 z" fill="#c7502e" />
      <path d="M30 22 h14 l-2.4 7 h-9.2 z" fill="#d9663c" opacity=".55" />
      <rect x="27" y="27.6" width="18" height="2.2" rx="1.1" fill="#5b6472" transform="rotate(8 36 28)" />
      <circle cx="34.4" cy="34.4" r="3.6" fill="#2b2b33" />
      <circle cx="34.4" cy="34.4" r="1.4" fill="#8d99a8" />
      {/* helmet */}
      <path d="M12 12 a5.6 5.6 0 0 1 11 0 z" fill="#eab63c" />
      <rect x="10.6" y="11.6" width="12.6" height="2.4" rx="1.2" fill="#d9a22e" />
      {/* head */}
      <circle cx="16.2" cy="15.8" r="3.4" fill="#d99a6c" />
      {/* body + vest */}
      <rect x="11.8" y="19" width="8.8" height="11.2" rx="3" fill="#2f6df6" />
      <rect x="11.8" y="21.2" width="8.8" height="2.1" rx="1" fill="#fff" opacity=".8" />
      {/* arm to barrow handle */}
      <path d="M20 22.4 q6 1.6 9 3.4" stroke="#d99a6c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* legs */}
      <rect x="12.6" y="30" width="3.2" height="8.6" rx="1.5" fill="#2b2b33" transform="rotate(8 14 34)" />
      <rect x="17" y="30" width="3.2" height="8.6" rx="1.5" fill="#3a3a46" transform="rotate(-6 18 34)" />
      <rect x="11.8" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
      <rect x="16.6" y="38" width="4.6" height="2.6" rx="1.2" fill="#22222a" />
    </svg>
  );
}

const SPRITES = [BrickCarrier, PipeCarrier, BarrowPusher];

export default function TinyWorkers({ count = 3, seed = 1, className = '' }) {
  const workers = Array.from({ length: count }, (_, i) => {
    const s = seed * 17.31 + i * 7.77;
    const Sprite = SPRITES[Math.floor(rand(s) * SPRITES.length) % SPRITES.length];
    const dir = rand(s + 1) > 0.5 ? 1 : -1;
    return {
      Sprite,
      key: i,
      left: `${4 + rand(s + 2) * 82}%`,
      scale: 0.82 + rand(s + 3) * 0.38,
      dur: 16 + rand(s + 4) * 18,
      delay: -rand(s + 5) * 14,
      drift: 10 + rand(s + 6) * 16,
      flip: dir < 0,
    };
  });

  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-12 select-none overflow-hidden ${className}`} aria-hidden="true">
      {workers.map((w) => (
        <div
          key={w.key}
          className="absolute bottom-1 h-9 w-9 sm:h-10 sm:w-10"
          style={{
            left: w.left,
            transform: `scale(${w.scale}) ${w.flip ? 'scaleX(-1)' : ''}`,
            animation: `tinyStroll ${w.dur}s linear ${w.delay}s infinite alternate, tinyBob 0.62s ease-in-out infinite`,
            ['--drift']: `${w.drift}vw`,
          }}
        >
          <w.Sprite />
        </div>
      ))}
    </div>
  );
}
