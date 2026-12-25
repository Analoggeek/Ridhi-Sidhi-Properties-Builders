'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogoMark } from '@/components/Logo';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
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
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.ok) {
        router.push('/admin');
      } else {
        setError(data.error || 'Incorrect username or password. Please try again.');
        setLoading(false);
      }
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-ink px-5 py-28">
      {/* ambient blueprint */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-blueprint" />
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
            <label className="block text-[10.5px] font-bold uppercase tracking-[0.26em] text-brassLight" htmlFor="admin-username">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              required
              autoComplete="username"
              placeholder="Enter username"
              className="mt-2.5 w-full rounded-2xl border border-white/12 bg-white/[0.07] px-5 py-4 text-[15px] text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-brass/60"
            />
            <label className="mt-5 block text-[10.5px] font-bold uppercase tracking-[0.26em] text-brassLight" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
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
              {loading ? 'Checking…' : 'Log In'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
