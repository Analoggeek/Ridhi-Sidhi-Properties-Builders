'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Georgia, serif', background: '#F7F2E8', color: '#14110D' }}>
        <div style={{ maxWidth: 480, margin: '0 auto', padding: '96px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 30, fontWeight: 600, margin: 0 }}>
            Kuch technical problem aa gayi
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: '#4a443c', marginTop: 14 }}>
            Page load karne mein dikkat hui. Refresh karke dobara koshish karein.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: 28, padding: '14px 30px', borderRadius: 999, border: 'none',
              background: '#14110D', color: '#F7F2E8', fontSize: 15, fontWeight: 600, cursor: 'pointer',
            }}
          >
            Dobara Koshish Karein
          </button>
          <p style={{ marginTop: 26, fontSize: 13, color: '#6b6459' }}>
            Support: +91 7454077778 · Ridhi Sidhi Properties & Builders
          </p>
        </div>
      </body>
    </html>
  );
}
