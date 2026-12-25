'use client';

import { useEffect, useState, useCallback } from 'react';

/* Real install counter — starts at 0, increments ONLY when this device
   actually installs the app (appinstalled event). A localStorage flag
   stops one device from being counted twice. No fake/base numbers. */
const COUNTED_KEY = 'rsp_install_counted_v1';

export default function PWARegister() {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  const reportInstall = useCallback(() => {
    try {
      if (localStorage.getItem(COUNTED_KEY)) return;
      localStorage.setItem(COUNTED_KEY, '1');
    } catch {
      /* storage unavailable — still report once for this session */
    }
    fetch('/api/downloads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ installed: true }),
    })
      .then((r) => r.json())
      .then((d) => { if (typeof d.count === 'number') setCount(d.count); })
      .catch(() => {});
  }, []);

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
      reportInstall();
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    fetch('/api/downloads')
      .then((r) => r.json())
      .then((d) => { if (typeof d.count === 'number') setCount(d.count); })
      .catch(() => {});

    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [reportInstall]);

  const install = useCallback(async () => {
    if (deferred) {
      deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === 'accepted') {
        setJustInstalled(true);
        reportInstall();
      }
      setDeferred(null);
      setOpen(false);
    } else {
      setOpen(true);
    }
  }, [deferred, reportInstall]);

  if (installed && !justInstalled) return null;

  const hasRealCount = typeof count === 'number' && count > 0;

  return (
    <>
      {/* Floating install pill — app logo + real install count + install icon */}
      <div className="fixed bottom-24 left-5 z-50 print:hidden lg:bottom-5">
        <button
          onClick={install}
          aria-label="Download our app"
          className="group flex items-center gap-3 rounded-full border border-brass/40 bg-ink/95 py-2.5 pl-2.5 pr-4 text-left text-cream shadow-lift backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-brass"
        >
          {/* app logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/icon-192.png"
            alt="Ridhi Sidhi app icon"
            width={42}
            height={42}
            className="h-[42px] w-[42px] shrink-0 rounded-[12px] object-cover ring-1 ring-white/25"
            draggable="false"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-[13.5px] font-bold">Download our App</span>
            <span className="text-[11.5px] tabular-nums text-brassLight">
              {justInstalled
                ? 'Thank you! Installed ✓'
                : hasRealCount
                  ? `${count.toLocaleString('en-IN')} ${count === 1 ? 'install' : 'installs'}`
                  : 'Free • 1-click install'}
            </span>
          </span>
          {/* install icon */}
          <span className="relative ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass text-ink transition-transform duration-300 group-hover:translate-y-0.5">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M4 20h16" />
            </svg>
            <span className="ripple-ring absolute inset-0 rounded-full border border-brass" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* Instruction modal (iOS / unsupported) */}
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-4 backdrop-blur-sm sm:items-center" onClick={() => setOpen(false)}>
          <div className="glass-panel w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-semibold">Install the App</h3>
            {isIOS ? (
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink/80">
                <li>Open this website in Safari</li>
                <li>Tap the <strong>Share</strong> icon at the bottom</li>
                <li>Select <strong>Add to Home Screen</strong></li>
                <li>Tap Add — the icon will appear on your home screen</li>
              </ol>
            ) : (
              <p className="mt-3 text-sm text-ink/75">
                Open the Chrome menu (⋮) and select <strong>Install app</strong> / <strong>Add to Home screen</strong>. The app installs in one click.
              </p>
            )}
            <button className="btn-primary mt-5 w-full" onClick={() => setOpen(false)}>Got It</button>
          </div>
        </div>
      )}
    </>
  );
}
