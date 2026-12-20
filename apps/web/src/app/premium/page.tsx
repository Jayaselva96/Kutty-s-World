import { AppShell } from '@/components/AppShell';

export default function PremiumPage() {
  return (
    <AppShell
      title="Kutty's World Premium"
      subtitle="Little Hearts, Big Discoveries! Unlock the complete Tamil & English library."
      showBack
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-xl font-extrabold text-gray-900">Free Membership</h2>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✅ Basic Tamil &amp; English alphabets</li>
            <li>✅ Selected vocabulary &amp; songs</li>
            <li>✅ Selected stories</li>
            <li>✅ Limited learning games</li>
            <li>✅ Basic progress tracking</li>
          </ul>
        </div>

        <div className="rounded-3xl border-4 border-kuttySun bg-gradient-to-b from-amber-50 to-white p-6 shadow-lg">
          <span className="rounded-full bg-kuttySun px-3 py-1 text-xs font-extrabold text-gray-900">
            RECOMMENDED
          </span>
          <h2 className="mt-3 text-xl font-extrabold text-gray-900">Premium Membership</h2>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>⭐ Complete Tamil &amp; English alphabet library</li>
            <li>⭐ Expanded vocabulary &amp; flashcards</li>
            <li>⭐ Full original songs &amp; stories library</li>
            <li>⭐ Premium animated videos</li>
            <li>⭐ Additional games &amp; offline audio lessons</li>
            <li>⭐ Ad-free experience</li>
          </ul>
          <p className="mt-4 text-xs font-semibold text-gray-500">
            Web payments (Razorpay) &amp; Android Google Play Billing connect in Phase 6 with server-side verification.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
