import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

export default function ProfilePage() {
  return (
    <AppShell title="Child Profile" subtitle="Managed safely by parents — no child account required." showBack>
      <SampleNotice />
      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-pastelMint text-4xl">
            😊
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">Little Learner</h2>
            <p className="text-sm font-semibold text-kuttyTeal">Age Group: 3–4 • Tamil &amp; English</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-pastelSky p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyTeal">12</p>
            <p className="text-xs font-bold text-gray-600">Letters Learned</p>
          </div>
          <div className="rounded-2xl bg-pastelPeach p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyCoral">5</p>
            <p className="text-xs font-bold text-gray-600">Stories Read</p>
          </div>
          <div className="rounded-2xl bg-pastelLavender p-4 text-center">
            <p className="text-2xl font-extrabold text-purple-700">8</p>
            <p className="text-xs font-bold text-gray-600">Songs Sung</p>
          </div>
          <div className="rounded-2xl bg-pastelMint p-4 text-center">
            <p className="text-2xl font-extrabold text-emerald-700">4 Days</p>
            <p className="text-xs font-bold text-gray-600">Gentle Streak</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
