'use client';

import Link from 'next/link';

export default function ErrorPage({ error, reset }) {
  return (
    <div className="flex min-h-[80svh] items-center justify-center bg-cream px-5 py-24">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-clay/12 text-clay">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M12 8v5" /><circle cx="12" cy="16.2" r="0.6" fill="currentColor" />
            <path d="M10.3 3.9 2.6 17.2a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          </svg>
        </div>
        <h1 className="mt-7 font-display text-[1.9rem] font-semibold leading-tight text-ink">
          Kuch technical problem aa gayi
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">
          Page load karne mein dikkat hui. Refresh karke dobara koshish karein —
          ya seedha WhatsApp par baat karein, hum madad karenge.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button onClick={reset} className="btn-primary">
            Dobara Koshish Karein
          </button>
          <Link href="/" className="btn-ghost">Home Page</Link>
          <a
            href="https://wa.me/917454077778?text=Website%20par%20kuch%20problem%20aa%20rahi%20hai."
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#25D366] px-7 py-4 text-white hover:brightness-110"
          >
            WhatsApp Support
          </a>
        </div>
      </div>
    </div>
  );
}
