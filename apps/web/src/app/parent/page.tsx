'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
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

export default function ParentDashboardPage() {
  const [progress, setProgress] = useState<KuttyProgressState>(DEFAULT_PROGRESS);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    const sync = () => setProgress(loadProgress());
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  const showSaved = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const setLevel = (ageLevel: AgeLevel) => {
    setProgress(updateProgress((p) => ({ ...p, ageLevel })));
    playSuccess(progress.muted);
    showSaved();
  };

  const setVoice = (voiceMode: VoiceMode) => {
    setProgress(updateProgress((p) => ({ ...p, voiceMode })));
    speakText({
      text: voiceMode === 'tamil_female' ? 'வணக்கம்! குட்டீஸ் உலகத்திற்கு வரவேற்கிறோம்.' : 'Hello! Welcome to Kutty’s World!',
      lang: voiceMode === 'tamil_female' ? 'ta' : 'en',
      voiceMode,
      muted: progress.muted,
    });
    showSaved();
  };

  return (
    <AppShell
      title="Parent Dashboard • பெற்றோர் பலகை"
      subtitle="Manage your child’s learning level, voice settings, progress & membership."
      showBack
    >
      {savedToast && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-2 text-center text-sm font-black text-emerald-800">
          ✓ Settings saved!
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-amber-100 p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700">
            Achievement Stars
          </p>
          <p className="mt-1 text-4xl font-black text-amber-800">⭐ {progress.stars}</p>
        </div>
        <div className="rounded-3xl bg-pastelMint p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
            Games Completed
          </p>
          <p className="mt-1 text-4xl font-black text-teal-900">
            🎮 {progress.completedGames.length}
          </p>
        </div>
        <div className="rounded-3xl bg-pastelLavender p-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-wide text-purple-800">
            Membership Plan
          </p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-2xl font-black text-purple-900">
              {progress.isPremium ? '👑 Premium' : '🌱 Free'}
            </p>
            <Link
              href="/premium"
              className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-purple-800 shadow-sm"
            >
              Manage
            </Link>
          </div>
        </div>
      </div>

      {/* Child Profile & Age Level */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-black text-gray-900">
            Child Profile • குழந்தை விவரம்
          </h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-600">Child Name</label>
              <input
                type="text"
                value={progress.childName}
                onChange={(e) => {
                  const next = updateProgress((p) => ({ ...p, childName: e.target.value }));
                  setProgress(next);
                }}
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-bold text-gray-900 outline-none focus:border-kuttyTeal"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600">Age Learning Level</label>
              <div className="mt-2 grid gap-2">
                {([1, 2, 3] as AgeLevel[]).map((lvl) => {
                  const info = getAgeLevelLabel(lvl);
                  const active = progress.ageLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevel(lvl)}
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
          </div>
        </section>

        {/* Voice & Audio Settings */}
        <section className="rounded-3xl bg-white p-6 shadow-md">
          <h2 className="text-lg font-black text-gray-900">
            Voice & Audio Settings • குரல் அமைப்புகள்
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Uses built-in device speech synthesis — no paid API keys required.
          </p>
          <div className="mt-4 space-y-2">
            {VOICE_OPTIONS.map((v) => {
              const active = progress.voiceMode === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVoice(v.id)}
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

      {/* Activity History */}
      <section className="mt-6 rounded-3xl bg-white p-6 shadow-md">
        <h2 className="text-lg font-black text-gray-900">
          Recent Activity History • சமீபத்திய செயல்பாடுகள்
        </h2>
        <div className="mt-4 divide-y divide-gray-100">
          {progress.recentHistory.slice(0, 8).map((item) => (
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
      </section>
    </AppShell>
  );
}
