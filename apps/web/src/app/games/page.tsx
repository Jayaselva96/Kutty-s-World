'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import {
  ANIMALS_DATA,
  COLORS_DATA,
  FRUITS_VEGETABLES_DATA,
  SHAPES_DATA,
  getRandomPraise,
} from '@/data/learningData';
import {
  playAnimalSound,
  playCelebration,
  playGentleRetry,
  playSuccess,
  playTap,
  speakText,
} from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

type GameId =
  | 'animal-match'
  | 'memory'
  | 'color-pop'
  | 'count-fruits'
  | 'shape-sort'
  | 'find-object';

const GAME_CARDS: {
  id: GameId;
  icon: string;
  en: string;
  ta: string;
  desc: string;
  bg: string;
  level: string;
}[] = [
  {
    id: 'animal-match',
    icon: '🦁',
    en: 'Animal Matching',
    ta: 'விலங்கு பொருத்துதல்',
    desc: 'Listen to the animal sound and tap the right animal!',
    bg: 'bg-pastelPeach',
    level: 'Age 2–3',
  },
  {
    id: 'memory',
    icon: '🃏',
    en: 'Memory Cards',
    ta: 'நினைவாற்றல் அட்டைகள்',
    desc: 'Flip the cards to find cute matching pairs!',
    bg: 'bg-pastelSky',
    level: 'Age 3–4',
  },
  {
    id: 'color-pop',
    icon: '🎨',
    en: 'Colour Recognition',
    ta: 'நிறங்களைக் கண்டுபிடி',
    desc: 'Tap the bright colour asked by Kutty!',
    bg: 'bg-pastelLavender',
    level: 'Age 2–3',
  },
  {
    id: 'count-fruits',
    icon: '🍎',
    en: 'Count & Select',
    ta: 'எண்ணித் தேர்ந்தெடு',
    desc: 'Count the yummy fruits and pick the right number!',
    bg: 'bg-pastelMint',
    level: 'Age 3–5',
  },
  {
    id: 'shape-sort',
    icon: '🔺',
    en: 'Shape Sorting',
    ta: 'வடிவம் பொருத்துதல்',
    desc: 'Match the shape with its bilingual name!',
    bg: 'bg-amber-100',
    level: 'Age 2–4',
  },
  {
    id: 'find-object',
    icon: '🔍',
    en: 'Find the Object',
    ta: 'பொருளைக் கண்டுபிடி',
    desc: 'Look at the Tamil & English name and tap it!',
    bg: 'bg-rose-100',
    level: 'Age 3–5',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [progress, setProgress] = useState<KuttyProgressState | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; good: boolean } | null>(null);
  const [round, setRound] = useState(1);
  const [sessionStars, setSessionStars] = useState(0);

  // Quiz state for Animal, Colour, Shape, Object, Count games
  const [options, setOptions] = useState<
    { id: string; label: string; ta: string; emoji: string; colorHex?: string }[]
  >([]);
  const [targetId, setTargetId] = useState('');
  const [countValue, setCountValue] = useState(3);
  const [countEmoji, setCountEmoji] = useState('🍎');

  // Memory game state
  const [cards, setCards] = useState<
    { uid: number; pairId: string; emoji: string; flipped: boolean; matched: boolean }[]
  >([]);
  const [flippedIdx, setFlippedIdx] = useState<number[]>([]);

  useEffect(() => {
    setProgress(loadProgress());
    const sync = () => setProgress(loadProgress());
    window.addEventListener('kutty-progress-updated', sync);
    return () => window.removeEventListener('kutty-progress-updated', sync);
  }, []);

  const muted = progress?.muted ?? false;
  const voiceMode = progress?.voiceMode ?? 'english_female';

  const setupGameRound = (gameId: GameId) => {
    setFeedback(null);
    if (gameId === 'animal-match') {
      const pool = shuffle(ANIMALS_DATA.filter((a) => !a.isPremium)).slice(0, 4);
      const target = pool[Math.floor(Math.random() * pool.length)];
      setOptions(pool.map((a) => ({ id: a.id, label: a.en, ta: a.ta, emoji: a.emoji })));
      setTargetId(target.id);
      playAnimalSound(target.id, muted);
      speakText({ text: `Find the ${target.en}`, lang: 'en', voiceMode, muted });
    } else if (gameId === 'color-pop') {
      const pool = shuffle(COLORS_DATA).slice(0, 4);
      const target = pool[Math.floor(Math.random() * pool.length)];
      setOptions(
        pool.map((c) => ({
          id: c.id,
          label: c.en,
          ta: c.ta,
          emoji: c.emoji,
          colorHex: c.colorHex,
        }))
      );
      setTargetId(target.id);
      speakText({ text: `Tap ${target.en}`, lang: 'en', voiceMode, muted });
    } else if (gameId === 'shape-sort') {
      const pool = shuffle(SHAPES_DATA).slice(0, 4);
      const target = pool[Math.floor(Math.random() * pool.length)];
      setOptions(pool.map((s) => ({ id: s.id, label: s.en, ta: s.ta, emoji: s.emoji })));
      setTargetId(target.id);
      speakText({ text: `Where is the ${target.en}?`, lang: 'en', voiceMode, muted });
    } else if (gameId === 'find-object') {
      const pool = shuffle(FRUITS_VEGETABLES_DATA).slice(0, 4);
      const target = pool[Math.floor(Math.random() * pool.length)];
      setOptions(pool.map((f) => ({ id: f.id, label: f.en, ta: f.ta, emoji: f.emoji })));
      setTargetId(target.id);
      speakText({ text: `Find ${target.en}`, lang: 'en', voiceMode, muted });
    } else if (gameId === 'count-fruits') {
      const val = Math.floor(Math.random() * 6) + 2; // 2..7
      const emojis = ['🍎', '🍌', '🍓', '🍊', '🥭'];
      const chosenEmoji = emojis[Math.floor(Math.random() * emojis.length)];
      setCountValue(val);
      setCountEmoji(chosenEmoji);
      const choices = new Set<number>([val]);
      while (choices.size < 4) {
        const candidate = Math.max(1, val + Math.floor(Math.random() * 5) - 2);
        choices.add(candidate);
      }
      setOptions(
        shuffle(Array.from(choices)).map((n) => ({
          id: String(n),
          label: String(n),
          ta: `${n}`,
          emoji: '',
        }))
      );
      setTargetId(String(val));
      speakText({ text: `How many fruits do you see?`, lang: 'en', voiceMode, muted });
    } else if (gameId === 'memory') {
      const pairs = shuffle([
        { pairId: 'lion', emoji: '🦁' },
        { pairId: 'elephant', emoji: '🐘' },
        { pairId: 'apple', emoji: '🍎' },
        { pairId: 'butterfly', emoji: '🦋' },
      ]);
      const deck = shuffle(
        [...pairs, ...pairs].map((p, idx) => ({
          uid: idx,
          pairId: p.pairId,
          emoji: p.emoji,
          flipped: false,
          matched: false,
        }))
      );
      setCards(deck);
      setFlippedIdx([]);
      speakText({ text: 'Find all matching pairs!', lang: 'en', voiceMode, muted });
    }
  };

  const startGame = (gameId: GameId) => {
    setActiveGame(gameId);
    setRound(1);
    setSessionStars(0);
    playTap(muted);
    setupGameRound(gameId);
  };

  const handleOptionSelect = (id: string) => {
    if (!activeGame) return;
    if (id === targetId) {
      const praise = getRandomPraise('both');
      setFeedback({ text: praise, good: true });
      setSessionStars((s) => s + 2);
      playSuccess(muted);
      speakText({ text: getRandomPraise('en'), lang: 'en', voiceMode, muted });
      awardStars(
        GAME_CARDS.find((g) => g.id === activeGame)?.en ?? 'Mini Game',
        'Games',
        2,
        activeGame
      );
      setTimeout(() => {
        setRound((r) => r + 1);
        setupGameRound(activeGame);
      }, 1300);
    } else {
      playGentleRetry(muted);
      setFeedback({ text: 'Nice try! Tap another one • மீண்டும் முயற்சி செய்', good: false });
    }
  };

  const handleCardFlip = (idx: number) => {
    if (flippedIdx.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    playTap(muted);
    const nextCards = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const nextFlipped = [...flippedIdx, idx];
    setCards(nextCards);
    setFlippedIdx(nextFlipped);

    if (nextFlipped.length === 2) {
      const [a, b] = nextFlipped;
      if (nextCards[a].pairId === nextCards[b].pairId) {
        const matched = nextCards.map((c, i) =>
          i === a || i === b ? { ...c, matched: true } : c
        );
        setCards(matched);
        setFlippedIdx([]);
        setFeedback({ text: getRandomPraise('both'), good: true });
        setSessionStars((s) => s + 1);
        playSuccess(muted);

        if (matched.every((c) => c.matched)) {
          playCelebration(muted);
          awardStars('Memory Cards', 'Games', 3, 'memory');
          setFeedback({ text: 'You matched all pairs! அருமை! 🎉', good: true });
        }
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c))
          );
          setFlippedIdx([]);
        }, 800);
      }
    }
  };

  const targetOption = options.find((o) => o.id === targetId);

  return (
    <AppShell
      title="Learning Games • விளையாட்டுகள்"
      subtitle="Playful, ad-free, pressure-free games with stars and gentle voices!"
      showBack
    >
      {!activeGame ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GAME_CARDS.map((g) => {
            const done = progress?.completedGames.includes(g.id);
            return (
              <div
                key={g.id}
                className={`flex flex-col justify-between rounded-3xl ${g.bg} p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-5xl">{g.icon}</span>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-kuttyTeal">
                      {done ? '⭐ Played' : g.level}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-black text-gray-900">{g.en}</h2>
                  <p className="text-sm font-bold text-kuttyTeal">{g.ta}</p>
                  <p className="mt-2 text-sm text-gray-700">{g.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => startGame(g.id)}
                  className="mt-5 w-full rounded-full bg-white py-3 text-sm font-black text-kuttyCoral shadow-sm transition hover:bg-kuttyCoral hover:text-white"
                >
                  ▶ Play Now • விளையாடு
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="rounded-full bg-pastelSky px-4 py-2 text-xs font-extrabold text-kuttyTeal"
            >
              ← All Games
            </button>
            <div className="flex items-center gap-3 text-sm font-black">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                ⭐ +{sessionStars} Stars
              </span>
              <span className="rounded-full bg-pastelMint px-3 py-1 text-gray-700">
                Round {round}
              </span>
            </div>
          </div>

          {feedback && (
            <div
              className={`mt-4 rounded-2xl px-4 py-3 text-center text-base font-black ${
                feedback.good
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {activeGame === 'memory' ? (
            <div className="mt-6">
              <p className="mb-4 text-center text-lg font-black text-gray-900">
                Tap two cards to find matching pairs!
              </p>
              <div className="grid grid-cols-4 gap-3">
                {cards.map((card, idx) => (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardFlip(idx)}
                    className={`flex h-24 items-center justify-center rounded-2xl text-4xl shadow-md transition ${
                      card.flipped || card.matched
                        ? 'bg-pastelMint text-gray-900'
                        : 'bg-gradient-to-br from-kuttySun to-kuttyCoral text-white'
                    }`}
                  >
                    {card.flipped || card.matched ? card.emoji : '❓'}
                  </button>
                ))}
              </div>
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setupGameRound('memory')}
                  className="rounded-full bg-kuttyTeal px-6 py-2.5 text-sm font-extrabold text-white shadow-sm"
                >
                  🔄 Play Again
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 text-center">
              {activeGame === 'count-fruits' ? (
                <>
                  <h2 className="text-xl font-black text-gray-900">
                    How many do you see? • எத்தனை உள்ளன?
                  </h2>
                  <div className="my-5 flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-pastelPeach/50 p-6 text-5xl">
                    {Array.from({ length: countValue }).map((_, i) => (
                      <span key={i}>{countEmoji}</span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-black text-gray-900">
                    Tap:{' '}
                    <span className="text-kuttyCoral">
                      {targetOption?.label}
                    </span>{' '}
                    •{' '}
                    <span className="text-kuttyTeal">
                      {targetOption?.ta}
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeGame === 'animal-match') {
                        playAnimalSound(targetId, muted);
                      }
                      if (targetOption) {
                        speakText({
                          text: `Find ${targetOption.label}`,
                          lang: 'en',
                          voiceMode,
                          muted,
                        });
                      }
                    }}
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-pastelSky px-4 py-1.5 text-xs font-extrabold text-kuttyTeal"
                  >
                    🔊 Replay Sound
                  </button>
                </>
              )}

              <div className="mt-6 grid grid-cols-2 gap-4">
                {options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleOptionSelect(opt.id)}
                    className="flex flex-col items-center justify-center rounded-3xl border-2 border-gray-100 bg-pastelSky/20 p-6 shadow-sm transition hover:scale-105 hover:border-kuttyCoral hover:bg-pastelPeach/40"
                    style={
                      activeGame === 'color-pop' && opt.colorHex
                        ? { backgroundColor: opt.colorHex, borderColor: 'white' }
                        : undefined
                    }
                  >
                    {activeGame === 'count-fruits' ? (
                      <span className="text-5xl font-black text-kuttyCoral">
                        {opt.label}
                      </span>
                    ) : (
                      <>
                        <span className="text-5xl">{opt.emoji}</span>
                        <span
                          className={`mt-2 text-base font-black ${
                            activeGame === 'color-pop' ? 'text-white drop-shadow' : 'text-gray-900'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
