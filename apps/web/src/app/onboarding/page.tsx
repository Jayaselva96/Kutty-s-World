import Link from 'next/link';

const STEPS = [
  {
    icon: '🗣️',
    title: 'Tamil & English Together',
    desc: 'Learn alphabets, words, songs, and stories with warm natural voices.',
    bg: 'bg-pastelSky',
  },
  {
    icon: '🎵',
    title: 'Original Songs & Stories',
    desc: 'Sing along to cheerful melodies and read illustrated bedtime tales.',
    bg: 'bg-pastelPeach',
  },
  {
    icon: '🛡️',
    title: 'Safe for Little Learners',
    desc: 'Parent-managed profiles, no pressure rewards, and privacy-first design.',
    bg: 'bg-pastelMint',
  },
];

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pastelLavender via-white to-pastelSky p-6">
      <div className="w-full max-w-3xl text-center">
        <p className="text-sm font-extrabold uppercase tracking-wider text-kuttyTeal">
          Welcome to Kutty&apos;s World
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
          Little Hearts, Big Discoveries!
        </h1>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.title} className={`rounded-3xl ${s.bg} p-6 shadow-md`}>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
                {s.icon}
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-gray-900">{s.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/language"
            className="rounded-full bg-kuttyTeal px-8 py-4 text-base font-extrabold text-white shadow-lg transition hover:scale-105"
          >
            Choose Language →
          </Link>
        </div>
      </div>
    </main>
  );
}
