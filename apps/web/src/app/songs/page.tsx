'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { DEFAULT_SONGS, formatDuration, type SongRecord } from '@/data/mediaCatalog';
import { fetchSongs } from '@/lib/cmsClient';

export default function SongsLibraryPage() {
  const [songs, setSongs] = useState<SongRecord[]>(DEFAULT_SONGS);
  const [langFilter, setLangFilter] = useState<'all' | 'ta' | 'en'>('all');
  const [source, setSource] = useState<'api' | 'local'>('local');

  useEffect(() => {
    let active = true;
    fetchSongs().then((res) => {
      if (!active) return;
      setSongs(res.items);
      setSource(res.source);
    });
    return () => {
      active = false;
    };
  }, []);

  const visible = songs.filter((song) => {
    if (langFilter === 'all') return true;
    return song.language === langFilter || song.language === 'both';
  });

  return (
    <AppShell
      title="Songs Library • பாடல்கள்"
      subtitle="Sing along to joyful Tamil and English educational songs with lyrics."
      showBack
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {([
            { id: 'all', label: 'All Songs' },
            { id: 'ta', label: 'தமிழ் (Tamil)' },
            { id: 'en', label: 'English' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLangFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                langFilter === tab.id
                  ? 'bg-kuttyCoral text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-pastelLavender'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {source === 'api' && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
            ● Live CMS Connected
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((song) => (
          <Link
            key={song.slug}
            href={`/songs/${song.slug}`}
            className="group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-pastelLavender text-3xl">
              {song.image ? (
                <img
                  src={song.image}
                  alt={song.titleEn}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                song.icon ?? '🎵'
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-extrabold text-gray-900">{song.titleEn}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    song.isPremium
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-pastelMint text-kuttyTeal'
                  }`}
                >
                  {song.isPremium ? 'PREMIUM' : 'FREE'}
                </span>
              </div>
              <p className="truncate text-xs font-bold text-purple-700">{song.titleTa}</p>
              <p className="mt-1 text-xs font-medium text-gray-500">
                {song.language === 'ta'
                  ? 'Tamil'
                  : song.language === 'en'
                    ? 'English'
                    : 'Bilingual'}{' '}
                • {formatDuration(song.durationSec)}
              </p>
            </div>
            <span className="text-xl text-kuttyCoral transition group-hover:scale-110">▶</span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
