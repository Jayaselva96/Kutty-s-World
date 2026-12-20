'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const NAV_ITEMS = [
  { href: '/home', label: 'Home', ta: 'முகப்பு', icon: '🏠' },
  { href: '/learn/tamil', label: 'Tamil', ta: 'தமிழ்', icon: 'அ' },
  { href: '/learn/english', label: 'English', ta: 'ஆங்கிலம்', icon: 'A' },
  { href: '/songs', label: 'Songs', ta: 'பாடல்', icon: '🎵' },
  { href: '/stories', label: 'Stories', ta: 'கதை', icon: '📖' },
  { href: '/games', label: 'Games', ta: 'விளையாட்டு', icon: '🎮' },
];

export function AppShell({
  title,
  subtitle,
  children,
  showBack = false,
  backHref = '/home',
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  showBack?: boolean;
  backHref?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pastelSky via-[#FFFDF9] to-pastelMint pb-24">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            {showBack && (
              <Link
                href={backHref}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pastelPeach text-lg font-bold text-kuttyCoral shadow-sm transition hover:scale-105"
                aria-label="Back"
              >
                ←
              </Link>
            )}
            <Link href="/home" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-xl shadow-sm">
                🐘
              </span>
              <div className="leading-tight">
                <p className="text-base font-extrabold text-gray-900">Kutty&apos;s World</p>
                <p className="text-[11px] font-semibold text-kuttyTeal">Little Hearts, Big Discoveries!</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/premium"
              className="rounded-full bg-kuttySun px-3.5 py-1.5 text-xs font-extrabold text-gray-900 shadow-sm transition hover:brightness-95"
            >
              ⭐ Premium
            </Link>
            <Link
              href="/parent"
              className="rounded-full bg-pastelLavender px-3 py-1.5 text-xs font-bold text-purple-800 transition hover:bg-purple-100"
            >
              Parent
            </Link>
            <Link
              href="/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-pastelMint text-base shadow-sm"
              aria-label="Child Profile"
            >
              😊
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {(title || subtitle) && (
          <div className="mb-6">
            {title && <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">{title}</h1>}
            {subtitle && <p className="mt-1 text-sm font-medium text-gray-600 md:text-base">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>

      <nav
        aria-label="Main Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-100 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-around px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-[54px] flex-col items-center rounded-2xl px-2 py-1.5 text-[11px] font-bold transition ${
                  active ? 'bg-pastelSky text-kuttyTeal' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
