import Link from 'next/link';
import { AppShell } from '@/components/AppShell';

export default function SettingsPage() {
  return (
    <AppShell title="Settings" subtitle="Language, audio speed, and parent controls." showBack>
      <div className="space-y-4 rounded-3xl bg-white p-6 shadow-md">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="font-extrabold text-gray-900">Default Language</p>
            <p className="text-xs text-gray-500">Tamil, English, or Both</p>
          </div>
          <Link href="/language" className="rounded-full bg-pastelSky px-4 py-1.5 text-xs font-bold text-kuttyTeal">
            Change
          </Link>
        </div>

        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="font-extrabold text-gray-900">Narration Voice Speed</p>
            <p className="text-xs text-gray-500">0.75x (Slow) • 1.0x (Normal) • 1.25x (Fast)</p>
          </div>
          <span className="rounded-full bg-pastelMint px-4 py-1.5 text-xs font-bold text-emerald-800">1.0x</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-extrabold text-gray-900">Admin Portal</p>
            <p className="text-xs text-gray-500">Content management &amp; AI Studio (admin role required)</p>
          </div>
          <Link href="/admin" className="rounded-full bg-pastelLavender px-4 py-1.5 text-xs font-bold text-purple-800">
            Open
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
