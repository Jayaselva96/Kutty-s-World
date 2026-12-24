'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import type { DisplayLanguage } from '@/data/homepageData';
import { useAuth } from '@/lib/authContext';
import { loadProgress, updateProgress } from '@/lib/progressStore';
import { playTap, stopSpeaking } from '@/lib/audioEngine';

const DESKTOP_NAV = [
  { href: '/home', en: 'Home', ta: 'முகப்பு', icon: '🏠' },
  { href: '/learn/tamil', en: 'Tamil', ta: 'தமிழ்', icon: 'அ' },
  { href: '/learn/english', en: 'English', ta: 'ஆங்கிலம்', icon: 'A' },
  { href: '/vocabulary', en: 'Explore', ta: 'கற்றுக்கொள்', icon: '🐾' },
  { href: '/games', en: 'Games', ta: 'விளையாட்டு', icon: '🎮' },
  { href: '/stories', en: 'Stories', ta: 'கதைகள்', icon: '📖' },
  { href: '/songs', en: 'Songs', ta: 'பாடல்கள்', icon: '🎵' },
];

const MOBILE_BOTTOM_NAV = [
  { href: '/home', label: 'Home', icon: '🏠' },
  { href: '/vocabulary', label: 'Explore', icon: '🐾' },
  { href: '/games', label: 'Games', icon: '🎮' },
  { href: '/stories', label: 'Stories', icon: '📖' },
  { href: '/songs', label: 'Songs', icon: '🎵' },
  { href: '/parent', label: 'Parent', icon: '👨‍👩‍👧' },
];

export function AppShell({
  title,
  subtitle,
  children,
  showBack = false,
  backHref = '/home',
  language,
  onLanguageChange,
  fullWidth = false,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  showBack?: boolean;
  backHref?: string;
  language?: DisplayLanguage;
  onLanguageChange?: (lang: DisplayLanguage) => void;
  fullWidth?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { status: authStatus, parent, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [internalLang, setInternalLang] = useState<DisplayLanguage>('both');
  const [stars, setStars] = useState(0);
  const [muted, setMuted] = useState(false);

  const activeLang = language ?? internalLang;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push('/home');
  };

  useEffect(() => {
    const sync = () => {
      const p = loadProgress();
      setStars(p.stars);
      setMuted(p.muted);
    };
    sync();
    window.addEventListener('kutty-progress-updated', sync);
    try {
      const saved = window.localStorage.getItem('kutty-display-lang');
      if (saved === 'en' || saved === 'ta' || saved === 'both') {
        if (onLanguageChange) {
          onLanguageChange(saved);
        } else {
          setInternalLang(saved);
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return () => window.removeEventListener('kutty-progress-updated', sync);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLangSwitch = (next: DisplayLanguage) => {
    setInternalLang(next);
    if (onLanguageChange) onLanguageChange(next);
    try {
      window.localStorage.setItem('kutty-display-lang', next);
    } catch {
      // Ignore storage access errors
    }
    updateProgress((prev) => ({ ...prev, displayLang: next }));
    playTap(muted);
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (nextMuted) stopSpeaking();
    updateProgress((prev) => ({ ...prev, muted: nextMuted }));
    if (!nextMuted) playTap(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pastelSky/80 via-[#FFFDF9] to-pastelMint/70 pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/90 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            {showBack && (
              <Link
                href={backHref}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pastelPeach text-lg font-bold text-kuttyCoral shadow-sm transition hover:scale-105"
                aria-label="Back"
              >
                ←
              </Link>
            )}
            <Link href="/home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-xl shadow-sm">
                🐘
              </span>
              <div className="leading-tight">
                <p className="text-base font-black tracking-tight text-gray-900">
                  Kutty&apos;s World
                </p>
                <p className="text-[11px] font-bold text-kuttyTeal">
                  குட்டீஸ் உலகம்
                </p>
              </div>
            </Link>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {DESKTOP_NAV.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== '/home' && pathname.startsWith(item.href + '/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? 'bg-pastelSky text-kuttyTeal shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {activeLang === 'ta' ? item.ta : item.en}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/parent"
              className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-700 shadow-sm transition hover:scale-105"
              title="Earned Stars"
            >
              <span>⭐</span>
              <span>{stars}</span>
            </Link>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-pastelLavender text-base shadow-sm transition hover:scale-105"
            >
              {muted ? '🔇' : '🔊'}
            </button>

            <div
              role="group"
              aria-label="Language selector"
              className="hidden items-center rounded-full border border-sky-100 bg-pastelSky/60 p-0.5 sm:flex"
            >
              {(
                [
                  { id: 'both', label: 'EN/த' },
                  { id: 'en', label: 'EN' },
                  { id: 'ta', label: 'தமிழ்' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleLangSwitch(opt.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
                    activeLang === opt.id
                      ? 'bg-white text-kuttyTeal shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {authStatus === 'loading' ? (
              <span className="hidden h-7 w-24 animate-pulse rounded-full bg-gray-100 sm:inline-flex" />
            ) : authStatus === 'authenticated' && parent ? (
              <div className="hidden items-center gap-1.5 sm:inline-flex">
                <Link
                  href="/parent"
                  className="rounded-full bg-pastelMint px-3.5 py-1.5 text-xs font-extrabold text-kuttyTeal shadow-sm transition hover:brightness-95"
                  title={parent.email}
                >
                  {activeLang === 'ta' ? 'கணக்கு' : 'Account'}
                </Link>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100"
                >
                  {activeLang === 'ta' ? 'வெளியேறு' : 'Logout'}
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden rounded-full bg-kuttyCoral px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-95 sm:inline-flex"
              >
                {activeLang === 'ta' ? 'உள்நுழைக' : 'Login / Register'}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pastelSky text-lg font-bold text-gray-800 shadow-sm lg:hidden"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mb-3 flex items-center justify-between gap-2 sm:hidden">
              <span className="text-xs font-bold text-gray-500">Language / மொழி</span>
              <div className="flex items-center rounded-full border border-sky-100 bg-pastelSky/60 p-0.5">
                {(
                  [
                    { id: 'both', label: 'EN/த' },
                    { id: 'en', label: 'EN' },
                    { id: 'ta', label: 'தமிழ்' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleLangSwitch(opt.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
                      activeLang === opt.id
                        ? 'bg-white text-kuttyTeal shadow-sm'
                        : 'text-gray-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {DESKTOP_NAV.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'bg-pastelSky text-kuttyTeal'
                        : 'bg-gray-50 text-gray-700 hover:bg-pastelPeach/60'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{activeLang === 'ta' ? item.ta : item.en}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 flex gap-2">
              {authStatus === 'authenticated' && parent ? (
                <>
                  <Link
                    href="/parent"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-2xl bg-pastelMint px-4 py-2.5 text-center text-sm font-extrabold text-kuttyTeal shadow-sm"
                  >
                    {activeLang === 'ta' ? 'பெற்றோர் பலகை' : 'Parent Dashboard'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="rounded-2xl bg-rose-50 px-4 py-2.5 text-center text-sm font-extrabold text-rose-700"
                  >
                    {activeLang === 'ta' ? 'வெளியேறு' : 'Logout'}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-2xl bg-kuttyCoral px-4 py-2.5 text-center text-sm font-extrabold text-white shadow-sm"
                  >
                    {activeLang === 'ta' ? 'உள்நுழைக' : 'Login'}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-2xl bg-pastelLavender px-4 py-2.5 text-center text-sm font-extrabold text-purple-800"
                  >
                    {activeLang === 'ta' ? 'பதிவு செய்க' : 'Register'}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className={fullWidth ? '' : 'mx-auto max-w-6xl px-4 py-6'}>
        {(title || subtitle) && (
          <div className={fullWidth ? 'mx-auto max-w-7xl px-4 pt-6' : 'mb-6'}>
            {title && (
              <h1 className="text-2xl font-black text-gray-900 md:text-3xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1 text-sm font-semibold text-gray-600 md:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </main>

      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-100 bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center justify-around px-1 py-2">
          {MOBILE_BOTTOM_NAV.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/home' && pathname.startsWith(item.href + '/'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-[50px] flex-col items-center rounded-2xl px-2 py-1 text-[10px] font-bold transition ${
                  active
                    ? 'bg-pastelSky text-kuttyTeal'
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="mt-0.5">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
