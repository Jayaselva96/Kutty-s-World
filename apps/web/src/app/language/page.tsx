import Link from 'next/link';

export default function LanguageSelectionPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pastelPeach via-white to-pastelMint p-6 text-center">
      <div className="w-full max-w-2xl">
        <span className="text-5xl">🐘</span>
        <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
          Pick Your Learning Language
        </h1>
        <p className="mt-2 text-sm font-medium text-gray-600">
          You can switch anytime from the Home screen or Parent Dashboard.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Link
            href="/home?lang=ta"
            className="rounded-3xl border-4 border-white bg-pastelPeach p-8 shadow-lg transition hover:-translate-y-1"
          >
            <div className="text-5xl font-extrabold text-kuttyCoral">அ</div>
            <h2 className="mt-3 text-2xl font-extrabold text-gray-900">தமிழ் (Tamil)</h2>
            <p className="mt-1 text-sm text-gray-600">எழுத்துக்கள், பாடல்கள், கதைகள்</p>
          </Link>

          <Link
            href="/home?lang=en"
            className="rounded-3xl border-4 border-white bg-pastelSky p-8 shadow-lg transition hover:-translate-y-1"
          >
            <div className="text-5xl font-extrabold text-kuttyTeal">A</div>
            <h2 className="mt-3 text-2xl font-extrabold text-gray-900">English</h2>
            <p className="mt-1 text-sm text-gray-600">Alphabets, Songs, Stories &amp; Words</p>
          </Link>
        </div>

        <Link
          href="/home"
          className="mt-8 inline-block rounded-full bg-gray-900 px-8 py-3 text-sm font-extrabold text-white shadow-md transition hover:scale-105"
        >
          Learn Both (Tamil + English) →
        </Link>
      </div>
    </main>
  );
}
