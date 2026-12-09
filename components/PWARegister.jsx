'use client';

import { useEffect, useState, useCallback } from 'react';

export default function PWARegister() {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    setIsIOS(/iphone|ipad|ipod/i.test(navigator.userAgent));

    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setJustInstalled(true);
      setDeferred(null);
      fetch('/api/downloads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
        .then((r) => r.json())
        .then((d) => setCount(d.count))
        .catch(() => {});
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    fetch('/api/downloads')
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => {});

    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (deferred) {
      deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === 'accepted') {
        setJustInstalled(true);
      }
      setDeferred(null);
      setOpen(false);
    } else {
      setOpen(true);
    }
  }, [deferred]);

  if (installed && !justInstalled) return null;

  return (
    <>
      {/* Floating install pill — download icon + live download count */}
      <div className="fixed bottom-24 left-5 z-50 print:hidden lg:bottom-5">
        <button
          onClick={install}
          aria-label="Download our app"
          className="group flex items-center gap-3 rounded-full border border-brass/40 bg-ink/95 py-2.5 pl-3 pr-4 text-cream shadow-lift backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-brass"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brass text-ink">
            {/* download icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M4 20h16" />
            </svg>
            <span className="ripple-ring absolute inset-0 rounded-full border border-brass" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[13px] font-bold">Download our App</span>
            <span className="text-[11px] text-brassLight tabular-nums">
              {justInstalled ? 'Thank you! Installed ✓' : count !== null ? `${count.toLocaleString('en-IN')}+ installs` : 'Free • 1-click install'}
            </span>
          </span>
        </button>
      </div>

      {/* Instruction modal (iOS / unsupported) */}
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-4 backdrop-blur-sm sm:items-center" onClick={() => setOpen(false)}>
          <div className="glass-panel w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-semibold">App install karein</h3>
            {isIOS ? (
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink/80">
                <li>Safari mein yeh website kholein</li>
                <li>Bottom par <strong>Share</strong> icon dabayein</li>
                <li><strong>Add to Home Screen</strong> select karein</li>
                <li>Add par tap karein — icon aa jayega!</li>
              </ol>
            ) : (
              <p className="mt-3 text-sm text-ink/75">
                Chrome menu (⋮) mein jayein aur <strong>Install app</strong> / <strong>Add to Home screen</strong> select karein. Ek click mein app install ho jayega.
              </p>
            )}
            <button className="btn-primary mt-5 w-full" onClick={() => setOpen(false)}>Samajh gaya</button>
          </div>
        </div>
      )}
    </>
  );
}
