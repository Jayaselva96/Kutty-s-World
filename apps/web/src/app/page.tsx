import Link from 'next/link';

export default function SplashPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pastelSky via-pastelPeach to-pastelMint p-6 text-center">
      <div className="flex h-32 w-32 animate-bounce items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-kuttySun to-kuttyCoral text-7xl shadow-xl">
        🐘
      </div>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 md:text-6xl">
        Kutty&apos;s World
      </h1>
      <p className="mt-1 text-2xl font-bold text-kuttyCoral">குட்டி உலகம்</p>
      <p className="mt-3 text-base font-bold text-kuttyTeal md:text-lg">
        Little Hearts, Big Discoveries!
      </p>
      <p className="mt-2 max-w-md text-sm text-gray-600">
        A joyful bilingual Tamil &amp; English learning world made specially for curious children aged 1–6.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/onboarding"
          className="rounded-full bg-kuttyCoral px-8 py-4 text-base font-extrabold text-white shadow-lg transition hover:scale-105"
        >
          Let&apos;s Start! →
        </Link>
        <Link
          href="/home"
          className="rounded-full bg-white px-7 py-4 text-base font-extrabold text-kuttyTeal shadow-md transition hover:bg-pastelSky"
        >
          Explore Home
        </Link>
      </div>
    </main>
  );
}
