'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogoMark } from '@/components/Logo';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.ok) {
        router.push('/admin');
      } else {
        setError(data.error || 'Galat password. Dobara koshish karein.');
        setLoading(false);
      }
    } catch {
      setError('Network error. Dobara koshish karein.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-ink px-5 py-28">
      {/* ambient glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-brass/20 blur-[110px]" />
        <div className="absolute -left-20 bottom-10 h-96 w-96 rounded-full bg-forest/40 blur-[110px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="dark-panel overflow-hidden">
          <div className="border-b border-white/10 px-8 py-7 text-center">
            <div className="mx-auto w-fit">
              <LogoMark size={62} />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-cream">Admin Panel</h1>
            <p className="mt-1.5 text-[12px] text-cream/55">Ridhi Sidhi Properties & Builders</p>
          </div>

          <form onSubmit={submit} className="px-8 py-8">
            <label className="block text-[10.5px] font-bold uppercase tracking-[0.26em] text-brassLight">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              required
              placeholder="••••••••••"
              className="mt-2.5 w-full rounded-2xl border border-white/12 bg-white/[0.07] px-5 py-4 text-[15px] text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-brass/60"
            />

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 rounded-xl border border-clay/40 bg-clay/15 px-4 py-2.5 text-[12.5px] font-semibold text-[#f0a08a]"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-brass mt-6 w-full !py-4 text-[15px] disabled:opacity-60"
            >
              {loading ? 'Checking…' : 'Login Karein'}
            </button>

            <p className="mt-6 text-center text-[11px] leading-relaxed text-cream/40">
              Demo password: <code className="rounded bg-white/10 px-2 py-0.5 text-brassLight">admin@ridhi2026</code>
              <br />Settings tab se change karein.
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
