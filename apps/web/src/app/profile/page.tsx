'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { useAuth } from '@/lib/authContext';
import {
  DEFAULT_PROGRESS,
  getAgeLevelLabel,
  loadProgress,
  type KuttyProgressState,
} from '@/lib/progressStore';

export default function ProfilePage() {
  const { status, parent, activeChild, progress: remoteProgress, updateChild } = useAuth();
  const [progress, setProgress] = useState<KuttyProgressState>(DEFAULT_PROGRESS);
  const [nameInput, setNameInput] = useState('');
  const [ageInput, setAgeInput] = useState(3);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(loadProgress());
    sync();
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  useEffect(() => {
    if (activeChild) {
      setNameInput(activeChild.name);
      setAgeInput(activeChild.age);
    } else {
      setNameInput(progress.childName);
      setAgeInput(progress.childAge);
    }
  }, [activeChild, progress.childName, progress.childAge]);

  const stars = remoteProgress?.stars ?? progress.stars;
  const storiesRead = remoteProgress?.storiesRead?.length ?? progress.storiesRead.length;
  const songsCompleted = remoteProgress?.songsCompleted?.length ?? progress.songsCompleted.length;
  const gamesCompleted = remoteProgress?.completedGames?.length ?? progress.completedGames.length;
  const displayLevel = activeChild?.ageLevel ?? progress.ageLevel;
  const levelInfo = getAgeLevelLabel(displayLevel);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChild) return;
    setSaving(true);
    const res = await updateChild(activeChild.id, {
      name: nameInput.trim() || activeChild.name,
      age: Math.min(10, Math.max(1, Number(ageInput) || 3)),
    });
    setSaving(false);
    setStatusMsg(res.ok ? 'Saved to your family account!' : res.error ?? 'Could not save.');
    setTimeout(() => setStatusMsg(null), 2600);
  };

  return (
    <AppShell
      title="Child Profile"
      subtitle="Managed safely by parents — track your little learner’s journey."
      showBack
    >
      {status === 'unauthenticated' && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-sky-200 bg-pastelSky/60 p-4">
          <p className="text-sm font-bold text-gray-800">
            Log in or register to save {progress.childName}&apos;s stars and progress to your parent
            account.
          </p>
          <div className="flex gap-2">
            <Link
              href="/login?next=/profile"
              className="rounded-full bg-kuttyCoral px-4 py-2 text-xs font-extrabold text-white shadow"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-kuttyTeal shadow-sm"
            >
              Register
            </Link>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-2 text-center text-sm font-black text-emerald-800">
          {statusMsg}
        </div>
      )}

      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-pastelMint text-4xl">
              {activeChild?.avatar || progress.avatar || '😊'}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">
                {activeChild?.name ?? progress.childName}
              </h2>
              <p className="text-sm font-semibold text-kuttyTeal">
                Age {activeChild?.age ?? progress.childAge} • {levelInfo.title}
              </p>
              <p className="text-xs font-medium text-gray-500">
                {parent ? `Parent: ${parent.fullName}` : 'Guest Mode (temporary local progress)'}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-amber-100 px-5 py-3 text-center">
            <p className="text-2xl font-black text-amber-800">⭐ {stars}</p>
            <p className="text-[11px] font-bold text-amber-700">Stars Earned</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-pastelSky p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyTeal">
              {remoteProgress?.completedActivities?.length ?? progress.completedActivities.length}
            </p>
            <p className="text-xs font-bold text-gray-600">Activities</p>
          </div>
          <div className="rounded-2xl bg-pastelPeach p-4 text-center">
            <p className="text-2xl font-extrabold text-kuttyCoral">{storiesRead}</p>
            <p className="text-xs font-bold text-gray-600">Stories Read</p>
          </div>
          <div className="rounded-2xl bg-pastelLavender p-4 text-center">
            <p className="text-2xl font-extrabold text-purple-700">{songsCompleted}</p>
            <p className="text-xs font-bold text-gray-600">Songs Completed</p>
          </div>
          <div className="rounded-2xl bg-pastelMint p-4 text-center">
            <p className="text-2xl font-extrabold text-emerald-700">{gamesCompleted}</p>
            <p className="text-xs font-bold text-gray-600">Games Finished</p>
          </div>
        </div>

        {status === 'authenticated' && activeChild ? (
          <form onSubmit={handleSave} className="mt-6 grid gap-3 rounded-2xl bg-gray-50 p-4 sm:grid-cols-3">
            <label className="block text-xs font-bold text-gray-600">
              Child Name
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={60}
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
            <div className="flex items-end gap-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-full bg-kuttyTeal px-5 py-2.5 text-sm font-extrabold text-white shadow transition hover:opacity-90 disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <Link
                href="/parent"
                className="rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-kuttyTeal shadow-sm"
              >
                Dashboard
              </Link>
            </div>
          </form>
        ) : null}
      </div>
    </AppShell>
  );
}
