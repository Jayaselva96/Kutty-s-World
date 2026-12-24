'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { ENGLISH_LETTERS, getRandomPraise } from '@/data/learningData';
import { playTap, speakText } from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

export default function EnglishLearningPage() {
  const [progress, setProgress] = useState<KuttyProgressState | null>(null);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [praise, setPraise] = useState<string | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    const sync = () => setProgress(loadProgress());
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  const muted = progress?.muted ?? false;
  const voiceMode = progress?.voiceMode ?? 'english_female';
  const isPremium = progress?.isPremium ?? false;

  const handleTap = (item: (typeof ENGLISH_LETTERS)[number], idx: number) => {
    const unlocked = idx < 10 || isPremium;
    if (!unlocked) {
      speakText({
        text: `Unlock Premium to explore letter ${item.letter} for ${item.word}`,
        lang: 'en',
        voiceMode,
        muted,
      });
      setPraise(`👑 Unlock Premium to practice ${item.letter} — ${item.word}!`);
      setTimeout(() => setPraise(null), 2600);
      return;
    }

    setActiveLetter(item.letter);
    playTap(muted);
    speakText({
      text: `${item.letter} for ${item.word}`,
      lang: 'en',
      voiceMode: voiceMode === 'tamil_female' ? 'english_female' : voiceMode,
      muted,
    });
    awardStars(`English Letter ${item.letter}`, 'English Letters', 1);
    setPraise(`${getRandomPraise('en')} • ${item.letter} for ${item.word} (${item.ta})`);
    setTimeout(() => setPraise(null), 2400);
  };

  return (
    <AppShell
      title="English Learning • ABC Phonics"
      subtitle="Tap any letter to hear phonics aloud with a friendly bilingual example word."
      showBack
    >
      {praise && (
        <div className="mb-4 rounded-2xl bg-sky-100 px-4 py-2 text-center text-sm font-black text-kuttyTeal">
          {praise}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
        {ENGLISH_LETTERS.map((item, idx) => {
          const unlocked = idx < 10 || isPremium;
          const isSelected = activeLetter === item.letter;
          return (
            <button
              key={item.letter}
              type="button"
              onClick={() => handleTap(item, idx)}
              className={`relative flex flex-col items-center justify-center rounded-3xl p-4 shadow-md transition hover:-translate-y-1 ${
                isSelected
                  ? 'bg-kuttyTeal text-white ring-4 ring-sky-200'
                  : unlocked
                    ? 'bg-pastelSky text-kuttyTeal hover:bg-sky-100'
                    : 'bg-white text-gray-700'
              }`}
            >
              {!unlocked && (
                <span className="absolute right-2 top-2 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800">
                  PRO
                </span>
              )}
              <span className="text-3xl font-extrabold">{item.letter}</span>
              <span className="mt-1 text-xl">{item.emoji}</span>
              <span
                className={`mt-1 text-xs font-bold ${
                  isSelected ? 'text-white' : 'text-gray-800'
                }`}
              >
                {item.word}
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  isSelected ? 'text-sky-100' : 'text-gray-500'
                }`}
              >
                {item.ta}
              </span>
            </button>
          );
        })}
      </div>

      {!isPremium && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-amber-50 p-4 text-sm font-semibold text-amber-900 shadow-sm">
          <span>Letters A–J are free. Upgrade to Premium to unlock K–Z phonics too!</span>
          <Link
            href="/premium"
            className="rounded-full bg-kuttySun px-4 py-1.5 text-xs font-extrabold text-gray-900 shadow"
          >
            View Plans →
          </Link>
        </div>
      )}
    </AppShell>
  );
}
