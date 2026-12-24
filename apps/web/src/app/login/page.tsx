'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { useAuth } from '@/lib/authContext';

function safeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) return '/parent';
  return raw;
}

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status, login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextPath = safeNextPath(searchParams.get('next'));

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace(nextPath);
    }
  }, [status, router, nextPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    const result = await login(email.trim().toLowerCase(), password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? 'Invalid email or password.');
      return;
    }

    router.push(nextPath);
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-4xl shadow-md">
            👨‍👩‍👧
          </div>
          <h1 className="mt-4 text-2xl font-black text-gray-900">Welcome Back!</h1>
          <p className="mt-1 text-sm font-semibold text-kuttyTeal">
            மீண்டும் வருக • Parent Login
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Log in to manage your children&apos;s profiles and synced learning progress.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-extrabold text-gray-700">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900 outline-none transition focus:border-kuttyTeal focus:bg-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="block text-xs font-extrabold text-gray-700">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-bold text-kuttyTeal hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative mt-1">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 text-sm font-semibold text-gray-900 outline-none transition focus:border-kuttyTeal focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-extrabold text-kuttyTeal hover:bg-pastelSky/60"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-kuttyCoral px-6 py-3.5 text-sm font-black text-white shadow-md transition hover:brightness-95 disabled:opacity-60"
          >
            {submitting ? 'Logging in...' : 'Log In →'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs font-semibold text-gray-600">
          New to Kutty&apos;s World?{' '}
          <Link href="/register" className="font-black text-kuttyTeal hover:underline">
            Create a parent account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AppShell showBack backHref="/home">
      <Suspense
        fallback={
          <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center text-sm font-bold text-gray-500 shadow-md">
            Loading login form...
          </div>
        }
      >
        <LoginFormInner />
      </Suspense>
    </AppShell>
  );
}
