'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { TAMIL_VOWELS, getRandomPraise } from '@/data/learningData';
import { playSuccess, playTap, speakText } from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

export default function TamilLearningPage() {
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

  const handleTap = (item: (typeof TAMIL_VOWELS)[number]) => {
    setActiveLetter(item.letter);
    playTap(muted);
    speakText({
      text: `${item.letter}. ${item.wordTa}`,
      lang: 'ta',
      voiceMode: 'tamil_female',
      muted,
    });
    awardStars(`Tamil Letter ${item.letter}`, 'Tamil Letters', 1);
    setPraise(`${getRandomPraise('ta')} • ${item.letter} — ${item.wordTa} (${item.wordEn})`);
    setTimeout(() => setPraise(null), 2400);
  };

  const handlePlayAll = () => {
    playSuccess(muted);
    const full = TAMIL_VOWELS.map((v) => v.letter).join(', ');
    speakText({
      text: full,
      lang: 'ta',
      voiceMode: 'tamil_female',
      muted,
      rate: 0.78,
    });
  };

  return (
    <AppShell
      title="Tamil Learning • தமிழ் கற்றல்"
      subtitle="Tap any letter to hear clear Tamil pronunciation and earn stars!"
      showBack
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-lg font-extrabold text-gray-800">உயிர் எழுத்துக்கள் (Tamil Vowels)</h2>
          <p className="text-xs font-medium text-gray-500">
            12 letters • Tap a card to listen and learn a word.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePlayAll}
          className="rounded-full bg-kuttyCoral px-5 py-2 text-xs font-extrabold text-white shadow transition hover:opacity-90"
        >
          🔊 Listen to All
        </button>
      </div>

      {praise && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-2 text-center text-sm font-black text-emerald-800">
          {praise}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {TAMIL_VOWELS.map((item) => {
          const isSelected = activeLetter === item.letter;
          return (
            <button
              key={item.letter}
              type="button"
              onClick={() => handleTap(item)}
              className={`flex flex-col items-center justify-center rounded-3xl p-4 shadow-md transition hover:-translate-y-1 ${
                isSelected
                  ? 'bg-kuttyCoral text-white ring-4 ring-orange-200'
                  : 'bg-pastelPeach text-kuttyCoral hover:bg-orange-100'
              }`}
            >
              <span className="text-4xl font-extrabold">{item.letter}</span>
              <span className="mt-2 text-2xl">{item.emoji}</span>
              <span
                className={`mt-1 text-xs font-extrabold ${
                  isSelected ? 'text-white' : 'text-gray-800'
                }`}
              >
                {item.wordTa}
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  isSelected ? 'text-orange-100' : 'text-gray-500'
                }`}
              >
                {item.wordEn}
              </span>
            </button>
          );
        })}
      </div>
    </AppShell>
  );
}
