'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { useAuth } from '@/lib/authContext';
import {
  DEFAULT_PROGRESS,
  getAgeLevelLabel,
  loadProgress,
  updateProgress,
  type AgeLevel,
  type KuttyProgressState,
} from '@/lib/progressStore';
import { playSuccess, speakText, type VoiceMode } from '@/lib/audioEngine';

const VOICE_OPTIONS: { id: VoiceMode; title: string; sub: string; icon: string }[] = [
  { id: 'tamil_female', title: 'Tamil Female Voice', sub: 'தமிழ் பெண் குரல்', icon: '🗣️' },
  { id: 'english_female', title: 'English Female Voice', sub: 'Warm & gentle', icon: '🎙️' },
  { id: 'character', title: 'Cute Character Voice', sub: 'Playful mascot', icon: '🐘' },
];

const AVATARS = ['😊', '🦁', '🐘', '🐰', '🐼', '🦋', '🌟', '🚀'];

export default function ParentDashboardPage() {
  const router = useRouter();
  const {
    status,
    parent,
    childrenList,
    activeChild,
    progress: remoteProgress,
    addChild,
    updateChild,
    deleteChild,
    selectChild,
    logout,
  } = useAuth();

  const [localState, setLocalState] = useState<KuttyProgressState>(DEFAULT_PROGRESS);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Add child form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(3);
  const [newAvatar, setNewAvatar] = useState('😊');

  // Edit active child form state
  const [editName, setEditName] = useState('');
  const [editAge, setEditAge] = useState(3);
  const [editAvatar, setEditAvatar] = useState('😊');
  const [savingChild, setSavingChild] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login?next=/parent');
    }
  }, [status, router]);

  useEffect(() => {
    setLocalState(loadProgress());
    const sync = () => setLocalState(loadProgress());
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  useEffect(() => {
    if (activeChild) {
      setEditName(activeChild.name);
      setEditAge(activeChild.age);
      setEditAvatar(activeChild.avatar || '😊');
    }
  }, [activeChild]);

  const flashSaved = (msg: string) => {
    setErrorBanner(null);
    setSavedToast(msg);
    setTimeout(() => setSavedToast(null), 2400);
  };

  if (status === 'loading') {
    return (
      <AppShell title="Parent Dashboard • பெற்றோர் பலகை" showBack>
        <div className="rounded-3xl bg-white p-10 text-center text-sm font-bold text-gray-500 shadow-md">
          Loading your family account...
        </div>
      </AppShell>
    );
  }

  if (status === 'unauthenticated' || !parent) {
    return (
      <AppShell title="Parent Dashboard • பெற்றோர் பலகை" showBack>
        <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-md">
          <div className="text-5xl">🔒</div>
          <h2 className="mt-4 text-xl font-black text-gray-900">Parent Login Required</h2>
          <p className="mt-2 text-sm text-gray-600">
            Please log in to view your children&apos;s profiles and synced learning progress.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login?next=/parent"
              className="rounded-full bg-kuttyCoral px-6 py-2.5 text-sm font-extrabold text-white shadow"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-pastelSky px-6 py-2.5 text-sm font-extrabold text-kuttyTeal"
            >
              Create Account
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const starsEarned = remoteProgress?.stars ?? localState.stars ?? 0;
  const storiesReadCount = remoteProgress?.storiesRead?.length ?? localState.storiesRead.length ?? 0;
  const songsCompletedCount =
    remoteProgress?.songsCompleted?.length ?? localState.songsCompleted.length ?? 0;
  const gamesCompletedCount =
    remoteProgress?.completedGames?.length ?? localState.completedGames.length ?? 0;
  const recentHistory = remoteProgress?.recentHistory ?? localState.recentHistory ?? [];

  const handleSaveChildProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChild) return;
    const cleanName = editName.trim();
    if (!cleanName) {
      setErrorBanner('Child name cannot be empty.');
      return;
    }
    setSavingChild(true);
    const res = await updateChild(activeChild.id, {
      name: cleanName,
      age: editAge,
      avatar: editAvatar,
    });
    setSavingChild(false);
    if (!res.ok) {
      setErrorBanner(res.error ?? 'Could not save child profile.');
      return;
    }
    flashSaved('Child profile updated!');
  };

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newName.trim();
    if (!cleanName) {
      setErrorBanner('Please enter a child name.');
      return;
    }
    setSavingChild(true);
    const res = await addChild({
      name: cleanName,
      age: newAge,
      avatar: newAvatar,
    });
    setSavingChild(false);
    if (!res.ok) {
      setErrorBanner(res.error ?? 'Could not add child.');
      return;
    }
    setNewName('');
    setNewAge(3);
    setNewAvatar('😊');
    setShowAddForm(false);
    flashSaved(`Added ${cleanName}!`);
  };

  const handleDeleteActiveChild = async () => {
    if (!activeChild || childrenList.length <= 1) return;
    const confirmed = window.confirm(
      `Delete ${activeChild.name}'s profile and all saved learning progress?`
    );
    if (!confirmed) return;
    const res = await deleteChild(activeChild.id);
    if (!res.ok) {
      setErrorBanner(res.error ?? 'Could not delete child.');
      return;
    }
    flashSaved('Child profile removed.');
  };

  const setLevel = async (ageLevel: AgeLevel) => {
    if (!activeChild) return;
    const res = await updateChild(activeChild.id, { ageLevel });
    if (!res.ok) {
      setErrorBanner(res.error ?? 'Unable to update learning level.');
      return;
    }
    updateProgress((p) => ({ ...p, ageLevel }));
    playSuccess(localState.muted);
    flashSaved('Learning level saved!');
  };

  const setVoice = async (voiceMode: VoiceMode) => {
    if (!activeChild) return;
    const res = await updateChild(activeChild.id, { voiceMode });
    if (!res.ok) {
      setErrorBanner(res.error ?? 'Unable to update voice preference.');
      return;
    }
    updateProgress((p) => ({ ...p, voiceMode }));
    speakText({
      text:
        voiceMode === 'tamil_female'
          ? 'வணக்கம்! குட்டீஸ் உலகத்திற்கு வரவேற்கிறோம்.'
          : 'Hello! Welcome to Kutty’s World!',
      lang: voiceMode === 'tamil_female' ? 'ta' : 'en',
      voiceMode,
      muted: localState.muted,
    });
    flashSaved('Voice setting saved!');
  };

  const handleLogout = async () => {
    await logout();
    router.push('/home');
  };

  return (
    <AppShell
      title="Parent Dashboard • பெற்றோர் பலகை"
      subtitle="Manage your children’s profiles, learning progress, and voice preferences."
      showBack
    >
      {/* Parent Account Banner */}
      <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-5 shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-2xl font-black text-white shadow">
            {parent.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-kuttyTeal">
              Parent Account
            </p>
            <h2 className="text-lg font-black text-gray-900">{parent.fullName}</h2>
            <p className="text-xs font-semibold text-gray-500">{parent.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/premium"
            className="rounded-full bg-amber-100 px-4 py-2 text-xs font-extrabold text-amber-800"
          >
            {activeChild?.isPremium ? '👑 Premium Plan' : '🌱 Free Plan'}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-rose-50 px-4 py-2 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100"
          >
            Logout
          </button>
        </div>
      </section>

      {savedToast && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-2.5 text-center text-sm font-black text-emerald-800">
          ✓ {savedToast}
        </div>
      )}
      {errorBanner && (
        <div className="mb-4 rounded-2xl bg-rose-100 px-4 py-2.5 text-center text-sm font-bold text-rose-700">
          {errorBanner}
        </div>
      )}

      {/* Multi-Child Switcher */}
      <section className="mb-6 rounded-3xl bg-white p-5 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-black text-gray-900">
            Your Children ({childrenList.length}) • குழந்தைகள்
          </h2>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="rounded-full bg-kuttyTeal px-4 py-2 text-xs font-extrabold text-white shadow transition hover:opacity-95"
          >
            {showAddForm ? 'Cancel' : '+ Add Child'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {childrenList.map((child) => {
            const selected = activeChild?.id === child.id;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => void selectChild(child.id)}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-2.5 text-left transition ${
                  selected
                    ? 'border-kuttyCoral bg-pastelPeach/60 shadow-sm'
                    : 'border-gray-100 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{child.avatar || '😊'}</span>
                <div>
                  <p className="text-sm font-black text-gray-900">{child.name}</p>
                  <p className="text-[11px] font-bold text-gray-500">
                    Age {child.age} • ⭐ {child.stars}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddChild}
            className="mt-4 grid gap-3 rounded-2xl border border-teal-100 bg-pastelMint/40 p-4 sm:grid-cols-4"
          >
            <input
              type="text"
              required
              placeholder="Child name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="rounded-xl border border-white bg-white px-3 py-2 text-sm font-semibold text-gray-900 sm:col-span-2"
            />
            <select
              value={newAge}
              onChange={(e) => setNewAge(Number(e.target.value))}
              className="rounded-xl border border-white bg-white px-3 py-2 text-sm font-semibold text-gray-900"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((a) => (
                <option key={a} value={a}>
                  {a} years old
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={savingChild}
              className="rounded-full bg-kuttyCoral px-4 py-2 text-xs font-extrabold text-white shadow disabled:opacity-60"
            >
              Save Child
            </button>
            <div className="flex flex-wrap items-center gap-2 sm:col-span-4">
              <span className="text-xs font-bold text-gray-600">Avatar:</span>
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setNewAvatar(av)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-xl transition ${
                    newAvatar === av ? 'bg-kuttySun shadow' : 'bg-white'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </form>
        )}
      </section>

      {/* Active Child Progress Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-3xl bg-amber-100 p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700">
            Stars Earned
          </p>
          <p className="mt-1 text-3xl font-black text-amber-800">⭐ {starsEarned}</p>
        </div>
        <div className="rounded-3xl bg-pastelPeach p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-kuttyCoral">
            Stories Read
          </p>
          <p className="mt-1 text-3xl font-black text-orange-800">📖 {storiesReadCount}</p>
        </div>
        <div className="rounded-3xl bg-pastelLavender p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-purple-800">
            Songs Completed
          </p>
          <p className="mt-1 text-3xl font-black text-purple-900">🎵 {songsCompletedCount}</p>
        </div>
        <div className="rounded-3xl bg-pastelMint p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
            Games Completed
          </p>
          <p className="mt-1 text-3xl font-black text-teal-900">🎮 {gamesCompletedCount}</p>
        </div>
      </div>

      {/* Edit Child Profile & Voice Settings */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-gray-900">
              Edit Child Profile • குழந்தை விவரம்
            </h2>
            {childrenList.length > 1 && (
              <button
                type="button"
                onClick={handleDeleteActiveChild}
                className="text-xs font-bold text-rose-600 hover:underline"
              >
                Remove
              </button>
            )}
          </div>

          <form onSubmit={handleSaveChildProfile} className="mt-4 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-600">Child Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-bold text-gray-900 outline-none focus:border-kuttyTeal"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600">Age</label>
                <select
                  value={editAge}
                  onChange={(e) => setEditAge(Number(e.target.value))}
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm font-bold text-gray-900 outline-none focus:border-kuttyTeal"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((a) => (
                    <option key={a} value={a}>
                      {a} yrs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-600">Avatar:</span>
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setEditAvatar(av)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-xl transition ${
                    editAvatar === av ? 'bg-pastelSky ring-2 ring-kuttyTeal' : 'bg-gray-50'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={savingChild}
              className="rounded-full bg-kuttyTeal px-6 py-2 text-xs font-extrabold text-white shadow disabled:opacity-60"
            >
              {savingChild ? 'Saving...' : 'Save Child Profile'}
            </button>
          </form>

          <div className="mt-5">
            <label className="text-xs font-bold text-gray-600">Age Learning Level</label>
            <div className="mt-2 grid gap-2">
              {([1, 2, 3] as AgeLevel[]).map((lvl) => {
                const info = getAgeLevelLabel(lvl);
                const active = activeChild?.ageLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => void setLevel(lvl)}
                    className={`rounded-2xl border-2 p-3 text-left transition ${
                      active
                        ? 'border-kuttyTeal bg-pastelSky/50'
                        : 'border-gray-100 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-gray-900">{info.title}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-kuttyTeal">
                        {info.ageRange}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-600">{info.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Voice Settings */}
        <section className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-black text-gray-900">
            Voice &amp; Audio Settings • குரல் அமைப்புகள்
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Saved separately for {activeChild?.name ?? 'your child'}.
          </p>
          <div className="mt-4 space-y-2">
            {VOICE_OPTIONS.map((v) => {
              const active = activeChild?.voiceMode === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => void setVoice(v.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 p-3.5 text-left transition ${
                    active
                      ? 'border-kuttyCoral bg-pastelPeach/50'
                      : 'border-gray-100 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{v.icon}</span>
                    <div>
                      <p className="text-sm font-black text-gray-900">{v.title}</p>
                      <p className="text-xs font-bold text-kuttyTeal">{v.sub}</p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-kuttyCoral">
                    {active ? 'Selected' : 'Preview'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Learning History */}
      <section className="mt-6 rounded-3xl bg-white p-6 shadow-md">
        <h2 className="text-lg font-black text-gray-900">
          Recent Learning History • சமீபத்திய செயல்பாடுகள்
        </h2>
        {recentHistory.length === 0 ? (
          <p className="mt-4 text-sm font-semibold text-gray-500">
            No learning activities recorded yet for {activeChild?.name ?? 'this child'}. Start a
            story, song, or game to earn stars!
          </p>
        ) : (
          <div className="mt-4 divide-y divide-gray-100">
            {recentHistory.slice(0, 12).map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-extrabold text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">
                  +{item.starsEarned} ⭐
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}
