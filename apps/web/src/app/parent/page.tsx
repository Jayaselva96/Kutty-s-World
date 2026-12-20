import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

export default function ParentDashboardPage() {
  return (
    <AppShell
      title="Parent Dashboard"
      subtitle="Manage child profiles, learning progress, screen-time guidance, and subscriptions."
      showBack
    >
      <SampleNotice />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-extrabold text-gray-900">Child Profile &amp; Preferences</h2>
          <p className="mt-2 text-sm text-gray-600">
            Language preference, age group (1–6), and privacy-first parental consent settings.
          </p>
          <Link href="/profile" className="mt-4 inline-block rounded-full bg-pastelSky px-4 py-2 text-xs font-bold text-kuttyTeal">
            View Child Profile →
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-extrabold text-gray-900">Subscription Status</h2>
          <p className="mt-2 text-sm text-gray-600">Current Plan: Free Membership</p>
          <Link href="/premium" className="mt-4 inline-block rounded-full bg-kuttySun px-4 py-2 text-xs font-extrabold text-gray-900">
            Upgrade to Premium →
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-extrabold text-gray-900">Screen-Time Guidance</h2>
          <p className="mt-2 text-sm text-gray-600">Recommended daily limit: 20 minutes</p>
          <Link href="/settings" className="mt-4 inline-block rounded-full bg-pastelMint px-4 py-2 text-xs font-bold text-emerald-800">
            Adjust Settings →
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-extrabold text-gray-900">Favorites &amp; Downloads</h2>
          <p className="mt-2 text-sm text-gray-600">Saved songs, stories, and offline audio lessons will appear here.</p>
        </div>
      </div>
    </AppShell>
  );
}
