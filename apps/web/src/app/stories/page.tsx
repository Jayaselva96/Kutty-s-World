'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { DEFAULT_STORIES, type StoryRecord } from '@/data/mediaCatalog';
import { fetchStories } from '@/lib/cmsClient';

export default function StoriesLibraryPage() {
  const [stories, setStories] = useState<StoryRecord[]>(DEFAULT_STORIES);
  const [filter, setFilter] = useState<'all' | 'free' | 'premium'>('all');
  const [source, setSource] = useState<'api' | 'local'>('local');

  useEffect(() => {
    let active = true;
    fetchStories().then((res) => {
      if (!active) return;
      setStories(res.items);
      setSource(res.source);
    });
    return () => {
      active = false;
    };
  }, []);

  const visible = stories.filter((s) => {
    if (filter === 'free') return !s.isPremium;
    if (filter === 'premium') return s.isPremium;
    return true;
  });

  return (
    <AppShell
      title="Stories Library • கதைகள்"
      subtitle="Read warm, illustrated bilingual moral and bedtime stories together."
      showBack
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['all', 'free', 'premium'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold capitalize transition ${
                filter === f
                  ? 'bg-kuttyTeal text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-pastelMint'
              }`}
            >
              {f === 'all' ? 'All Stories' : f}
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
        {visible.map((story) => (
          <Link
            key={story.slug}
            href={`/stories/${story.slug}`}
            className="group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-pastelMint text-4xl">
              {story.image ? (
                <img
                  src={story.image}
                  alt={story.titleEn}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                story.icon ?? '📖'
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-extrabold text-gray-900">{story.titleEn}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    story.isPremium
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-pastelMint text-kuttyTeal'
                  }`}
                >
                  {story.isPremium ? 'PREMIUM' : 'FREE'}
                </span>
              </div>
              <p className="truncate text-xs font-bold text-kuttyCoral">{story.titleTa}</p>
              <p className="mt-1 line-clamp-2 text-xs text-gray-500">{story.summaryEn}</p>
              <p className="mt-1 text-[10px] font-bold text-gray-400">
                {story.pages?.length || 4} pages • Level {story.ageLevel}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
