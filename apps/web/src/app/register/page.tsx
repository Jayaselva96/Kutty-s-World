'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { useAuth } from '@/lib/authContext';

export default function RegisterPage() {
  const router = useRouter();
  const { status, register } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState(3);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/parent');
    }
  }, [status, router]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters long.';
    } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      errs.password = 'Password must include at least one letter and one number.';
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      errs.acceptedTerms = 'Please accept the Terms and Conditions to continue.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setSubmitting(true);
    const result = await register({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      confirmPassword,
      acceptedTerms,
      childName: childName.trim() || undefined,
      childAge: childAge >= 1 && childAge <= 10 ? childAge : 3,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? 'Unable to create your account.');
      return;
    }

    router.push('/parent');
  };

  return (
    <AppShell showBack backHref="/home">
      <div className="mx-auto max-w-lg">
        <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-4xl shadow-md">
              🐘
            </div>
            <h1 className="mt-4 text-2xl font-black text-gray-900">
              Create Parent Account
            </h1>
            <p className="mt-1 text-sm font-semibold text-kuttyTeal">
              பெற்றோர் கணக்கை உருவாக்குங்கள்
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Save your child&apos;s stars, stories, songs, and progress safely across devices.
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
              <label htmlFor="fullName" className="block text-xs font-extrabold text-gray-700">
                Parent Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Priya Karthik"
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900 outline-none transition focus:border-kuttyTeal focus:bg-white"
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs font-bold text-rose-600">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-extrabold text-gray-700">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-900 outline-none transition focus:border-kuttyTeal focus:bg-white"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-bold text-rose-600">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-extrabold text-gray-700">
                Password *
              </label>
              <div className="relative mt-1">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 chars, letter & number"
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
              {fieldErrors.password && (
                <p className="mt-1 text-xs font-bold text-rose-600">{fieldErrors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-extrabold text-gray-700">
                Confirm Password *
              </label>
              <div className="relative mt-1">
                <input
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 text-sm font-semibold text-gray-900 outline-none transition focus:border-kuttyTeal focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-extrabold text-kuttyTeal hover:bg-pastelSky/60"
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirm ? 'Hide' : 'Show'}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p className="mt-1 text-xs font-bold text-rose-600">{fieldErrors.confirmPassword}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-2xl bg-pastelMint/40 p-3">
              <div className="col-span-2">
                <label htmlFor="childName" className="block text-[11px] font-extrabold text-gray-700">
                  First Child Name (optional)
                </label>
                <input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g. Aarav / குட்டி"
                  className="mt-1 w-full rounded-xl border border-white bg-white px-3 py-2 text-sm font-semibold text-gray-900 outline-none focus:border-kuttyTeal"
                />
              </div>
              <div>
                <label htmlFor="childAge" className="block text-[11px] font-extrabold text-gray-700">
                  Age
                </label>
                <select
                  id="childAge"
                  value={childAge}
                  onChange={(e) => setChildAge(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-white bg-white px-2.5 py-2 text-sm font-semibold text-gray-900 outline-none focus:border-kuttyTeal"
                >
                  {[1, 2, 3, 4, 5, 6].map((age) => (
                    <option key={age} value={age}>
                      {age} yrs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs font-semibold text-gray-600">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-kuttyTeal"
                />
                <span>
                  I am a parent or guardian and agree to the{' '}
                  <Link href="/settings" className="font-extrabold text-kuttyTeal underline">
                    Terms &amp; Conditions and Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {fieldErrors.acceptedTerms && (
                <p className="mt-1 text-xs font-bold text-rose-600">{fieldErrors.acceptedTerms}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-kuttyCoral px-6 py-3.5 text-sm font-black text-white shadow-md transition hover:brightness-95 disabled:opacity-60"
            >
              {submitting ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs font-semibold text-gray-600">
            Already have a parent account?{' '}
            <Link href="/login" className="font-black text-kuttyTeal hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
