'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/AppShell';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: { message?: string };
        error?: { message?: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? 'Unable to process your request right now.');
      } else {
        setMessage(
          json.data?.message ??
            'If an account exists with that email, password reset instructions will be sent.'
        );
      }
    } catch {
      setError('Unable to reach the server. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell showBack backHref="/login">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-lg sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-pastelLavender text-4xl shadow-sm">
            🔑
          </div>
          <h1 className="mt-4 text-2xl font-black text-gray-900">Forgot Password?</h1>
          <p className="mt-1 text-xs font-medium text-gray-500">
            Enter your registered parent email to request a password reset.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="reset-email" className="block text-xs font-extrabold text-gray-700">
              Email Address
            </label>
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900 outline-none focus:border-kuttyTeal focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-kuttyTeal px-6 py-3 text-sm font-black text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
          >
            {submitting ? 'Sending Request...' : 'Request Reset Link'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs font-semibold text-gray-600">
          Remember your password?{' '}
          <Link href="/login" className="font-black text-kuttyTeal hover:underline">
            Back to Login
          </Link>
        </p>
      </div>
    </AppShell>
  );
}
