'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import {
  ANIMAL_GROUPS,
  ANIMALS_DATA,
  COLORS_DATA,
  ENGLISH_LETTERS,
  FRUITS_VEGETABLES_DATA,
  NUMBERS_DATA,
  SHAPES_DATA,
  TAMIL_VOWELS,
  getRandomPraise,
} from '@/data/learningData';
import { playAnimalSound, playSuccess, playTap, speakText } from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

type CategoryTab = 'animals' | 'colors' | 'numbers' | 'letters' | 'fruits';

const TABS: { id: CategoryTab; en: string; ta: string; icon: string; bg: string }[] = [
  { id: 'animals', en: 'Animal World', ta: 'விலங்குகள்', icon: '🦁', bg: 'bg-pastelPeach' },
  { id: 'colors', en: 'Colours & Shapes', ta: 'நிறங்கள் & வடிவம்', icon: '🎨', bg: 'bg-pastelLavender' },
  { id: 'numbers', en: 'Numbers 1–20', ta: 'எண்கள்', icon: '🔢', bg: 'bg-pastelMint' },
  { id: 'letters', en: 'ABC & தமிழ்', ta: 'எழுத்துக்கள்', icon: '🔤', bg: 'bg-pastelSky' },
  { id: 'fruits', en: 'Fruits & Veg', ta: 'பழம் & காய்', icon: '🍎', bg: 'bg-amber-100' },
];

export default function VocabularyExplorePage() {
  const [tab, setTab] = useState<CategoryTab>('animals');
  const [animalGroup, setAnimalGroup] = useState<string>('all');
  const [letterTab, setLetterTab] = useState<'en' | 'ta'>('en');
  const [fruitTab, setFruitTab] = useState<'all' | 'fruits' | 'vegetables'>('all');
  const [praise, setPraise] = useState<string | null>(null);
  const [progress, setProgress] = useState<KuttyProgressState | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    const sync = () => setProgress(loadProgress());
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  const muted = progress?.muted ?? false;
  const voiceMode = progress?.voiceMode ?? 'english_female';
  const isPremium = progress?.isPremium ?? false;

  const triggerPraise = (label: string, cat: string) => {
    const msg = getRandomPraise('both');
    setPraise(`${msg} (${label})`);
    playSuccess(muted);
    awardStars(`Explored ${label}`, cat, 1);
    setTimeout(() => setPraise(null), 2200);
  };

  const speakBilingual = (en: string, ta: string, animalId?: string) => {
    if (animalId) {
      playAnimalSound(animalId, muted);
    } else {
      playTap(muted);
    }
    const lang = voiceMode === 'tamil_female' ? 'ta' : 'en';
    speakText({
      text: lang === 'ta' ? ta : en,
      lang,
      voiceMode,
      muted,
    });
  };

  const filteredAnimals =
    animalGroup === 'all'
      ? ANIMALS_DATA
      : ANIMALS_DATA.filter((a) => a.group === animalGroup);

  const filteredFruits =
    fruitTab === 'all'
      ? FRUITS_VEGETABLES_DATA
      : FRUITS_VEGETABLES_DATA.filter((f) => f.group === fruitTab);

  return (
    <AppShell
      title="Explore & Learn • கற்றுக்கொள்"
      subtitle="Tap any card to hear Tamil & English pronunciation and earn stars!"
      showBack
    >
      {praise && (
        <div className="mb-4 animate-bounce rounded-2xl bg-gradient-to-r from-kuttySun to-pastelPeach px-4 py-3 text-center text-sm font-black text-gray-900 shadow-md">
          🌟 {praise}
        </div>
      )}

      {/* Category Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                playTap(muted);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold shadow-sm transition ${
                active
                  ? 'scale-105 bg-kuttyCoral text-white shadow-md'
                  : `${t.bg} text-gray-800 hover:scale-105`
              }`}
            >
              <span className="text-lg">{t.icon}</span>
              <span>{t.en}</span>
            </button>
          );
        })}
      </div>

      {/* ANIMAL WORLD */}
      {tab === 'animals' && (
        <section>
          <div className="mb-4 flex flex-wrap gap-2">
            {ANIMAL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setAnimalGroup(g.id);
                  playTap(muted);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  animalGroup === g.id
                    ? 'bg-kuttyTeal text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-pastelSky'
                }`}
              >
                {g.en} • {g.ta}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredAnimals.map((animal) => {
              const locked = animal.isPremium && !isPremium;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => {
                    if (locked) {
                      speakText({ text: 'Premium item. Ask a parent to unlock.', lang: 'en', voiceMode, muted });
                      return;
                    }
                    speakBilingual(animal.en, animal.ta, animal.id);
                    triggerPraise(animal.en, 'Animal World');
                  }}
                  className={`relative flex flex-col items-center rounded-3xl p-4 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg ${
                    locked ? 'bg-gray-100 opacity-85' : 'bg-white'
                  }`}
                >
                  {locked && (
                    <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-gray-900">
                      👑 PRO
                    </span>
                  )}
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-pastelPeach/70 text-5xl">
                    {animal.emoji}
                  </div>
                  <h3 className="mt-3 text-base font-black text-gray-900">{animal.en}</h3>
                  <p className="text-sm font-bold text-kuttyTeal">{animal.ta}</p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-pastelSky px-3 py-1 text-[11px] font-extrabold text-kuttyTeal">
                    🔊 {animal.soundText ?? 'Hear sound'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* COLOURS & SHAPES */}
      {tab === 'colors' && (
        <section className="space-y-8">
          <div>
            <h2 className="mb-3 text-xl font-black text-gray-900">
              Basic Colours • அடிப்படை நிறங்கள்
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {COLORS_DATA.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => {
                    speakBilingual(color.en, color.ta);
                    triggerPraise(color.en, 'Colours');
                  }}
                  className="flex flex-col items-center rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white text-4xl shadow-md"
                    style={{ backgroundColor: color.colorHex }}
                  >
                    {color.emoji}
                  </div>
                  <p className="mt-3 text-base font-black text-gray-900">{color.en}</p>
                  <p className="text-sm font-bold text-kuttyTeal">{color.ta}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-black text-gray-900">
              Geometric Shapes • வடிவங்கள்
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {SHAPES_DATA.map((shape) => (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => {
                    speakBilingual(shape.en, shape.ta);
                    triggerPraise(shape.en, 'Shapes');
                  }}
                  className="flex flex-col items-center rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-5xl">{shape.emoji}</span>
                  <p className="mt-3 text-sm font-black text-gray-900">{shape.en}</p>
                  <p className="text-xs font-bold text-kuttyTeal">{shape.ta}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NUMBERS 1-20 */}
      {tab === 'numbers' && (
        <section>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
            {NUMBERS_DATA.map((num) => (
              <button
                key={num.value}
                type="button"
                onClick={() => {
                  speakBilingual(`${num.value}. ${num.en}`, num.ta);
                  triggerPraise(`${num.value}`, 'Numbers');
                }}
                className="flex flex-col items-center rounded-3xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:bg-pastelMint/30 hover:shadow-lg"
              >
                <span className="text-4xl font-black text-kuttyCoral">{num.value}</span>
                <p className="mt-1 text-sm font-black text-gray-900">{num.en}</p>
                <p className="text-xs font-bold text-kuttyTeal">{num.ta}</p>
                <div className="mt-2 flex max-w-[110px] flex-wrap justify-center gap-0.5 text-sm leading-none">
                  {Array.from({ length: Math.min(num.value, 10) }).map((_, i) => (
                    <span key={i}>{num.emoji}</span>
                  ))}
                  {num.value > 10 && (
                    <span className="text-[10px] font-black text-gray-500">
                      +{num.value - 10}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ABC & TAMIL LETTERS */}
      {tab === 'letters' && (
        <section>
          <div className="mb-4 flex gap-2">
            <button
              type="button"
              onClick={() => setLetterTab('en')}
              className={`rounded-full px-5 py-2 text-sm font-extrabold shadow-sm ${
                letterTab === 'en' ? 'bg-kuttyTeal text-white' : 'bg-white text-gray-700'
              }`}
            >
              English A–Z
            </button>
            <button
              type="button"
              onClick={() => setLetterTab('ta')}
              className={`rounded-full px-5 py-2 text-sm font-extrabold shadow-sm ${
                letterTab === 'ta' ? 'bg-kuttyCoral text-white' : 'bg-white text-gray-700'
              }`}
            >
              தமிழ் உயிரெழுத்துக்கள்
            </button>
          </div>

          {letterTab === 'en' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {ENGLISH_LETTERS.map((item) => (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => {
                    speakText({
                      text: `${item.letter} for ${item.word}`,
                      lang: 'en',
                      voiceMode,
                      muted,
                    });
                    triggerPraise(item.letter, 'ABC Letters');
                  }}
                  className="flex flex-col items-center rounded-3xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:bg-pastelSky/40"
                >
                  <span className="text-4xl font-black text-kuttyTeal">{item.letter}</span>
                  <span className="mt-1 text-3xl">{item.emoji}</span>
                  <p className="mt-1 text-xs font-black text-gray-900">{item.word}</p>
                  <p className="text-[11px] font-bold text-kuttyCoral">{item.ta}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {TAMIL_VOWELS.map((item) => (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => {
                    speakText({
                      text: `${item.letter}, ${item.wordTa}`,
                      lang: 'ta',
                      voiceMode: 'tamil_female',
                      muted,
                    });
                    triggerPraise(item.letter, 'Tamil Letters');
                  }}
                  className="flex flex-col items-center rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:bg-pastelPeach/40"
                >
                  <span className="text-5xl font-black text-kuttyCoral">{item.letter}</span>
                  <span className="mt-2 text-3xl">{item.emoji}</span>
                  <p className="mt-1 text-sm font-black text-gray-900">{item.wordTa}</p>
                  <p className="text-xs font-bold text-gray-500">{item.wordEn}</p>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* FRUITS & VEGETABLES */}
      {tab === 'fruits' && (
        <section>
          <div className="mb-4 flex gap-2">
            {(
              [
                { id: 'all', label: 'All • அனைத்தும்' },
                { id: 'fruits', label: 'Fruits • பழங்கள்' },
                { id: 'vegetables', label: 'Vegetables • காய்கறிகள்' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFruitTab(opt.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-extrabold ${
                  fruitTab === opt.id ? 'bg-kuttyTeal text-white' : 'bg-white text-gray-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredFruits.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  speakBilingual(item.en, item.ta);
                  triggerPraise(item.en, 'Fruits & Vegetables');
                }}
                className="flex flex-col items-center rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-5xl">{item.emoji}</span>
                <p className="mt-3 text-base font-black text-gray-900">{item.en}</p>
                <p className="text-sm font-bold text-kuttyTeal">{item.ta}</p>
                <span className="mt-2 rounded-full bg-pastelMint px-3 py-0.5 text-[10px] font-extrabold text-gray-700">
                  🔊 Tap to hear
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </AppShell>
  );
}
