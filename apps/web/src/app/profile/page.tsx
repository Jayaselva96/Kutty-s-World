'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import {
  DEFAULT_PROGRESS,
  getAgeLevelLabel,
  loadProgress,
  updateProgress,
  type KuttyProgressState,
} from '@/lib/progressStore';
import { syncProfileToBackend } from '@/lib/cmsClient';

export default function ProfilePage() {
  const [progress, setProgress] = useState<KuttyProgressState>(DEFAULT_PROGRESS);
  const [nameInput, setNameInput] = useState(DEFAULT_PROGRESS.childName);
  const [ageInput, setAgeInput] = useState(DEFAULT_PROGRESS.childAge);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadProgress();
    setProgress(loaded);
    setNameInput(loaded.childName);
    setAgeInput(loaded.childAge);
    const sync = () => {
      const updated = loadProgress();
      setProgress(updated);
    };
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  const levelInfo = getAgeLevelLabel(progress.ageLevel);
  const lettersCount = progress.recentHistory.filter((h) =>
    h.category.toLowerCase().includes('letter')
  ).length;
  const storiesCount = progress.recentHistory.filter((h) =>
    h.category.toLowerCase().includes('stor')
  ).length;
  const songsCount = progress.recentHistory.filter((h) =>
    h.category.toLowerCase().includes('song')
  ).length;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim() || 'Kutty';
    const cleanAge = Math.min(10, Math.max(1, Number(ageInput) || 3));
    const next = updateProgress((p) => ({
      ...p,
      childName: cleanName,
      childAge: cleanAge,
    }));
    setProgress(next);
    const synced = await syncProfileToBackend(next);
    setStatusMsg(synced ? 'Saved & synced with MongoDB!' : 'Saved on this device!');
    setTimeout(() => setStatusMsg(null), 2600);
  };

  return (
    <AppShell
      title="Child Profile"
      subtitle="Managed safely by parents — track your little learner’s journey."
      showBack
    >
      {statusMsg && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-2 text-center text-sm font-black text-emerald-800">
          ✓ {statusMsg}
        </div>
      )}

      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-pastelMint text-4xl">
              😊
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">{progress.childName}</h2>
              <p className="text-sm font-semibold text-kuttyTeal">
                Age {progress.childAge} • {levelInfo.title}
              </p>
              <p className="text-xs font-medium text-gray-500">
                {progress.isPremium ? '👑 Premium Member' : '🌱 Free Plan'}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-amber-100 px-5 py-3 text-center">
            <p className="text-2xl font-black text-amber-800">⭐ {progress.stars}</p>
            <p className="text-[11px] font-bold text-amber-700">Stars Earned</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-pastelSky p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyTeal">{lettersCount}</p>
            <p className="text-xs font-bold text-gray-600">Letters Practiced</p>
          </div>
          <div className="rounded-2xl bg-pastelPeach p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyCoral">{storiesCount}</p>
            <p className="text-xs font-bold text-gray-600">Stories Read</p>
          </div>
          <div className="rounded-2xl bg-pastelLavender p-4 text-center">
            <p className="text-2xl font-extrabold text-purple-700">{songsCount}</p>
            <p className="text-xs font-bold text-gray-600">Songs Sung</p>
          </div>
          <div className="rounded-2xl bg-pastelMint p-4 text-center">
            <p className="text-2xl font-extrabold text-emerald-700">
              {progress.completedGames.length}
            </p>
            <p className="text-xs font-bold text-gray-600">Games Finished</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 grid gap-3 rounded-2xl bg-gray-50 p-4 sm:grid-cols-3">
          <label className="block text-xs font-bold text-gray-600">
            Child Name
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={40}
              className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900"
            />
          </label>
          <label className="block text-xs font-bold text-gray-600">
            Age
            <input
              type="number"
              min={1}
              max={10}
              value={ageInput}
              onChange={(e) => setAgeInput(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900"
            />
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-full bg-kuttyTeal px-5 py-2.5 text-sm font-extrabold text-white shadow transition hover:opacity-90"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
