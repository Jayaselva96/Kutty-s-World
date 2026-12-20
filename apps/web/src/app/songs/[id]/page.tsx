import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

export default function SongPlayerPage({ params }: { params: { id: string } }) {
  return (
    <AppShell
      title="Song Video Player"
      subtitle={`Now previewing: ${params.id}`}
      showBack
      backHref="/songs"
    >
      <SampleNotice />
      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-pastelSky via-pastelLavender to-pastelPeach text-center">
          <span className="text-6xl">🎬</span>
          <p className="mt-3 text-base font-extrabold text-gray-800">Animated Video Player</p>
          <p className="text-xs text-gray-600">Streaming URL connects via CDN in Phases 3 &amp; 4.</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-full bg-kuttyCoral px-6 py-2.5 text-sm font-extrabold text-white shadow">
              ▶ Play
            </button>
            <button type="button" className="rounded-full bg-pastelSky px-5 py-2.5 text-sm font-bold text-kuttyTeal">
              ↻ Repeat
            </button>
          </div>
          <div className="text-xs font-bold text-gray-500">Speed: 0.75x • 1.0x • 1.25x</div>
        </div>
      </div>
    </AppShell>
  );
}
