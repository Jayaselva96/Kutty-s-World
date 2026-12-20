import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const SAMPLE_SONGS = [
  { id: 'nila-nila', title: 'Nila Nila Odi Vaa', lang: 'Tamil', duration: '1:45', free: true, icon: '🌙' },
  { id: 'abc-groove', title: 'Sunny ABC Song', lang: 'English', duration: '2:10', free: true, icon: '☀️' },
  { id: 'yanai-dance', title: 'Kutty Elephant Dance', lang: 'Tamil', duration: '2:00', free: false, icon: '🐘' },
  { id: 'rainbow-colors', title: 'Rainbow Colors Rhyme', lang: 'English', duration: '1:55', free: false, icon: '🌈' },
];

export default function SongsLibraryPage() {
  return (
    <AppShell
      title="Songs Library • பாடல்கள்"
      subtitle="Sing along to joyful Tamil and English educational songs."
      showBack
    >
      <SampleNotice />
      <div className="grid gap-4 sm:grid-cols-2">
        {SAMPLE_SONGS.map((song) => (
          <Link
            key={song.id}
            href={`/songs/${song.id}`}
            className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-0.5"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-pastelLavender text-3xl">
              {song.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-gray-900">{song.title}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    song.free ? 'bg-pastelMint text-kuttyTeal' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {song.free ? 'FREE' : 'PREMIUM'}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-gray-500">
                {song.lang} • {song.duration}
              </p>
            </div>
            <span className="text-xl text-kuttyCoral">▶</span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
