'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function FloatingActions() {
  const [whatsapp, setWhatsapp] = useState('7454077778');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => d?.settings?.whatsappPrimary && setWhatsapp(d.settings.whatsappPrimary))
      .catch(() => {});
  }, []);

  return (
    <div className="fixed bottom-24 right-5 z-50 flex flex-col items-end gap-3 print:hidden lg:bottom-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            className="glass-panel w-64 p-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brass">WhatsApp पर बात करें</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/70">
              Ek click mein hamari team se judiye. Aapka sawal, hamara jawab — turant.
            </p>
            <a
              href={`https://wa.me/91${whatsapp}?text=${encodeURIComponent('Namaste! Mujhe Ridhi Sidhi Properties & Builders ki services ke baare mein jaankari chahiye.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-3 w-full bg-[#25D366] py-3 text-sm font-bold text-white hover:brightness-110"
            >
              Chat Shuru Karein
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp chat"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 hover:scale-110"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z" />
        </svg>
        <span className="ripple-ring absolute inset-0 rounded-full border-2 border-[#25D366]" />
      </button>
    </div>
  );
}
