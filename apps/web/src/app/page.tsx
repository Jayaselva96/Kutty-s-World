import { CONTENT_CATEGORIES } from '@kutty-world/shared-content';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pastelSky via-pastelPeach to-pastelMint p-6 md:p-12">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-block rounded-full bg-white px-4 py-1 text-sm font-semibold text-kuttyTeal shadow-sm">
          Tamil • English • Ages 1–6
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
          Kutty&apos;s World <span className="text-kuttyCoral">குட்டி உலகம்</span>
        </h1>
        <p className="mt-2 text-base font-semibold text-kuttyTeal">
          Little Hearts, Big Discoveries!
        </p>
        <p className="mt-3 text-lg text-gray-700">
          Phase 1 monorepo foundation is ready. Full learning UI comes in Phase 2.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {CONTENT_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-0.5"
            >
              <p className="text-lg font-bold text-gray-800">{category.labelEn}</p>
              <p className="mt-1 text-sm font-medium text-kuttyTeal">{category.labelTa}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
