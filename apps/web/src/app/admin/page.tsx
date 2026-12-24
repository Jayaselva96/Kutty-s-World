'use client';

import { useCallback, useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import {
  DEFAULT_SONGS,
  DEFAULT_STORIES,
  type CmsLearningItemRecord,
  type SongRecord,
  type StoryRecord,
} from '@/data/mediaCatalog';
import {
  createSong,
  createStory,
  deleteSong,
  deleteStory,
  fetchCmsSummary,
  fetchLearningItems,
  fetchSongs,
  fetchStories,
  type CmsSummary,
} from '@/lib/cmsClient';

type AdminTab = 'stories' | 'songs' | 'items';

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<AdminTab>('stories');
  const [summary, setSummary] = useState<CmsSummary>({
    learningItems: 0,
    stories: DEFAULT_STORIES.length,
    songs: DEFAULT_SONGS.length,
    profiles: 1,
    dbConnected: false,
  });
  const [stories, setStories] = useState<StoryRecord[]>(DEFAULT_STORIES);
  const [songs, setSongs] = useState<SongRecord[]>(DEFAULT_SONGS);
  const [items, setItems] = useState<CmsLearningItemRecord[]>([]);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [newStory, setNewStory] = useState({
    slug: '',
    titleEn: '',
    titleTa: '',
    summaryEn: '',
    summaryTa: '',
    isPremium: false,
  });

  const [newSong, setNewSong] = useState({
    slug: '',
    titleEn: '',
    titleTa: '',
    language: 'both' as 'ta' | 'en' | 'both',
    durationSec: 120,
    isPremium: false,
  });

  const loadAll = useCallback(async () => {
    const [sumRes, storyRes, songRes, itemRes] = await Promise.all([
      fetchCmsSummary(),
      fetchStories(),
      fetchSongs(),
      fetchLearningItems(),
    ]);
    setSummary(sumRes);
    setStories(storyRes.items);
    setSongs(songRes.items);
    setItems(itemRes.items);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 3500);
  };

  const handleAddStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createStory({
      ...newStory,
      icon: '📖',
      ageLevel: 1,
      status: 'published',
      pages: [
        {
          pageNumber: 1,
          emoji: '📖',
          textEn: newStory.summaryEn,
          textTa: newStory.summaryTa,
        },
      ],
    });
    if (!res.ok) {
      showNotice('err', res.error);
      return;
    }
    setNewStory({ slug: '', titleEn: '', titleTa: '', summaryEn: '', summaryTa: '', isPremium: false });
    showNotice('ok', 'Story saved to MongoDB!');
    void loadAll();
  };

  const handleDeleteStory = async (slug: string) => {
    const res = await deleteStory(slug);
    if (!res.ok) {
      showNotice('err', res.error);
      return;
    }
    showNotice('ok', `Deleted story "${slug}".`);
    void loadAll();
  };

  const handleAddSong = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createSong({
      ...newSong,
      icon: '🎵',
      lyricsEn: [],
      lyricsTa: [],
      status: 'published',
    });
    if (!res.ok) {
      showNotice('err', res.error);
      return;
    }
    setNewSong({ slug: '', titleEn: '', titleTa: '', language: 'both', durationSec: 120, isPremium: false });
    showNotice('ok', 'Song saved to MongoDB!');
    void loadAll();
  };

  const handleDeleteSong = async (slug: string) => {
    const res = await deleteSong(slug);
    if (!res.ok) {
      showNotice('err', res.error);
      return;
    }
    showNotice('ok', `Deleted song "${slug}".`);
    void loadAll();
  };

  return (
    <AppShell
      title="Admin Content CMS"
      subtitle="Manage Kutty's World stories, songs, and learning items."
      showBack
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span
            className={`inline-block h-3 w-3 rounded-full ${
              summary.dbConnected ? 'bg-emerald-500' : 'bg-amber-400'
            }`}
          />
          <p className="text-sm font-bold text-gray-800">
            {summary.dbConnected
              ? 'MongoDB CMS Connected — changes save live.'
              : 'Local Catalog Mode — connect backend & MONGODB_URI to enable saving.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          className="rounded-full bg-pastelSky px-4 py-1.5 text-xs font-extrabold text-kuttyTeal"
        >
          ↻ Refresh
        </button>
      </div>

      {notice && (
        <div
          className={`mb-4 rounded-2xl px-4 py-2.5 text-sm font-bold ${
            notice.type === 'ok'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-rose-100 text-rose-800'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-3xl bg-pastelMint p-4 text-center shadow-sm">
          <p className="text-2xl font-black text-kuttyTeal">{summary.stories}</p>
          <p className="text-xs font-bold text-gray-600">Stories</p>
        </div>
        <div className="rounded-3xl bg-pastelLavender p-4 text-center shadow-sm">
          <p className="text-2xl font-black text-purple-700">{summary.songs}</p>
          <p className="text-xs font-bold text-gray-600">Songs</p>
        </div>
        <div className="rounded-3xl bg-pastelPeach p-4 text-center shadow-sm">
          <p className="text-2xl font-black text-kuttyCoral">{summary.learningItems}</p>
          <p className="text-xs font-bold text-gray-600">Learning Items</p>
        </div>
        <div className="rounded-3xl bg-pastelSky p-4 text-center shadow-sm">
          <p className="text-2xl font-black text-sky-700">{summary.profiles}</p>
          <p className="text-xs font-bold text-gray-600">Child Profiles</p>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        {(['stories', 'songs', 'items'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-xs font-extrabold capitalize transition ${
              tab === t ? 'bg-kuttyCoral text-white shadow' : 'bg-white text-gray-700'
            }`}
          >
            {t === 'items' ? 'Learning Items' : t}
          </button>
        ))}
      </div>

      {tab === 'stories' && (
        <div className="space-y-5">
          <form onSubmit={handleAddStory} className="grid gap-3 rounded-3xl bg-white p-5 shadow-md sm:grid-cols-2">
            <h2 className="text-base font-extrabold text-gray-900 sm:col-span-2">Add New Story</h2>
            <input
              required
              placeholder="slug (e.g. happy-duck)"
              value={newStory.slug}
              onChange={(e) => setNewStory({ ...newStory, slug: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="English Title"
              value={newStory.titleEn}
              onChange={(e) => setNewStory({ ...newStory, titleEn: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="தமிழ் தலைப்பு (Tamil Title)"
              value={newStory.titleTa}
              onChange={(e) => setNewStory({ ...newStory, titleTa: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="English Summary"
              value={newStory.summaryEn}
              onChange={(e) => setNewStory({ ...newStory, summaryEn: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="தமிழ் சுருக்கம் (Tamil Summary)"
              value={newStory.summaryTa}
              onChange={(e) => setNewStory({ ...newStory, summaryTa: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm sm:col-span-2"
            />
            <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
              <input
                type="checkbox"
                checked={newStory.isPremium}
                onChange={(e) => setNewStory({ ...newStory, isPremium: e.target.checked })}
              />
              Premium Story
            </label>
            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-full bg-kuttyTeal px-6 py-2 text-xs font-extrabold text-white shadow"
              >
                + Save Story
              </button>
            </div>
          </form>

          <div className="space-y-2">
            {stories.map((story) => (
              <div
                key={story.slug}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    {story.icon ?? '📖'} {story.titleEn}{' '}
                    <span className="text-xs font-bold text-kuttyCoral">• {story.titleTa}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    /{story.slug} • {story.isPremium ? 'PREMIUM' : 'FREE'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeleteStory(story.slug)}
                  className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'songs' && (
        <div className="space-y-5">
          <form onSubmit={handleAddSong} className="grid gap-3 rounded-3xl bg-white p-5 shadow-md sm:grid-cols-2">
            <h2 className="text-base font-extrabold text-gray-900 sm:col-span-2">Add New Song</h2>
            <input
              required
              placeholder="slug (e.g. little-star)"
              value={newSong.slug}
              onChange={(e) => setNewSong({ ...newSong, slug: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="English Title"
              value={newSong.titleEn}
              onChange={(e) => setNewSong({ ...newSong, titleEn: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="தமிழ் தலைப்பு (Tamil Title)"
              value={newSong.titleTa}
              onChange={(e) => setNewSong({ ...newSong, titleTa: e.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <select
              value={newSong.language}
              onChange={(e) =>
                setNewSong({ ...newSong, language: e.target.value as 'ta' | 'en' | 'both' })
              }
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm"
            >
              <option value="both">Bilingual</option>
              <option value="ta">Tamil</option>
              <option value="en">English</option>
            </select>
            <input
              type="number"
              min={15}
              max={600}
              value={newSong.durationSec}
              onChange={(e) => setNewSong({ ...newSong, durationSec: Number(e.target.value) })}
              className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
              <input
                type="checkbox"
                checked={newSong.isPremium}
                onChange={(e) => setNewSong({ ...newSong, isPremium: e.target.checked })}
              />
              Premium Song
            </label>
            <div className="flex justify-end sm:col-span-2">
              <button
                type="submit"
                className="rounded-full bg-kuttyTeal px-6 py-2 text-xs font-extrabold text-white shadow"
              >
                + Save Song
              </button>
            </div>
          </form>

          <div className="space-y-2">
            {songs.map((song) => (
              <div
                key={song.slug}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    {song.icon ?? '🎵'} {song.titleEn}{' '}
                    <span className="text-xs font-bold text-purple-700">• {song.titleTa}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    /{song.slug} • {song.language.toUpperCase()} • {song.isPremium ? 'PREMIUM' : 'FREE'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeleteSong(song.slug)}
                  className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'items' && (
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.slug} className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-extrabold text-gray-900">
                {item.emoji} {item.en}
              </p>
              <p className="text-xs font-bold text-kuttyTeal">{item.ta}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase text-gray-400">
                {item.category} • {item.isPremium ? 'PREMIUM' : 'FREE'}
              </p>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
