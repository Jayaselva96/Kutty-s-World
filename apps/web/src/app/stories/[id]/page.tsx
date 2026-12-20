import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

export default function StoryReaderPage({ params }: { params: { id: string } }) {
  return (
    <AppShell
      title="Story Reader"
      subtitle={`Reading: ${params.id}`}
      showBack
      backHref="/stories"
    >
      <SampleNotice />
      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="flex h-56 items-center justify-center rounded-2xl bg-pastelPeach text-7xl">
          🐰
        </div>
        <p className="mt-5 text-center text-lg font-bold text-gray-800">
          Once upon a time, in a sunny green garden, lived a kind little rabbit who loved sharing sweet carrots with all her friends.
        </p>
        <div className="mt-6 flex items-center justify-between">
          <button type="button" className="rounded-full bg-gray-100 px-5 py-2 text-sm font-bold text-gray-600">
            ← Previous
          </button>
          <button type="button" className="rounded-full bg-kuttyTeal px-5 py-2 text-sm font-bold text-white">
            🔊 Read Aloud
          </button>
          <button type="button" className="rounded-full bg-kuttyCoral px-5 py-2 text-sm font-bold text-white">
            Next →
          </button>
        </div>
      </div>
    </AppShell>
  );
}
