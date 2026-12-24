'use client';

import type { VoiceMode } from './audioEngine';

export type AgeLevel = 1 | 2 | 3;

export interface ActivityRecord {
  id: string;
  title: string;
  category: string;
  starsEarned: number;
  completedAt: string;
}

export interface KuttyProgressState {
  childName: string;
  childAge: number;
  ageLevel: AgeLevel;
  stars: number;
  completedGames: string[];
  completedActivities: string[];
  recentHistory: ActivityRecord[];
  voiceMode: VoiceMode;
  muted: boolean;
  isPremium: boolean;
  displayLang: 'both' | 'en' | 'ta';
}

const STORAGE_KEY = 'kutty-world-progress-v1';

export const DEFAULT_PROGRESS: KuttyProgressState = {
  childName: 'Kutty',
  childAge: 3,
  ageLevel: 1,
  stars: 12,
  completedGames: [],
  completedActivities: [],
  recentHistory: [
    {
      id: 'welcome-1',
      title: 'Welcome to Kutty’s World',
      category: 'Getting Started',
      starsEarned: 2,
      completedAt: new Date().toISOString(),
    },
  ],
  voiceMode: 'english_female',
  muted: false,
  isPremium: false,
  displayLang: 'both',
};

export function loadProgress(): KuttyProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<KuttyProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      completedActivities: Array.isArray(parsed.completedActivities)
        ? parsed.completedActivities
        : [],
      recentHistory: Array.isArray(parsed.recentHistory)
        ? parsed.recentHistory
        : DEFAULT_PROGRESS.recentHistory,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(next: KuttyProgressState): KuttyProgressState {
  if (typeof window === 'undefined') return next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('kutty-progress-updated', { detail: next }));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function updateProgress(
  updater: (prev: KuttyProgressState) => KuttyProgressState
): KuttyProgressState {
  const current = loadProgress();
  const next = updater(current);
  return saveProgress(next);
}

export function awardStars(
  title: string,
  category: string,
  starsEarned: number,
  gameId?: string
): KuttyProgressState {
  return updateProgress((prev) => {
    const completedGames =
      gameId && !prev.completedGames.includes(gameId)
        ? [...prev.completedGames, gameId]
        : prev.completedGames;

    const record: ActivityRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      category,
      starsEarned,
      completedAt: new Date().toISOString(),
    };

    return {
      ...prev,
      stars: prev.stars + starsEarned,
      completedGames,
      recentHistory: [record, ...prev.recentHistory].slice(0, 20),
    };
  });
}

export function getAgeLevelLabel(level: AgeLevel): {
  title: string;
  ta: string;
  ageRange: string;
  description: string;
} {
  switch (level) {
    case 1:
      return {
        title: 'Level 1: Little Explorer',
        ta: 'நிலை 1: சின்ன ஆராய்ச்சியாளர்',
        ageRange: 'Age 2–3',
        description: 'Basic colours, simple shapes, animals, sounds & simple matching.',
      };
    case 2:
      return {
        title: 'Level 2: Curious Learner',
        ta: 'நிலை 2: ஆர்வமுள்ள கற்பவர்',
        ageRange: 'Age 3–4',
        description: 'Alphabet, numbers, fruits & vegetables, basic puzzles & memory.',
      };
    case 3:
      return {
        title: 'Level 3: Bright Star',
        ta: 'நிலை 3: ஒளிரும் நட்சத்திரம்',
        ageRange: 'Age 4–5',
        description: 'Counting 1–20, Tamil & English letters, problem-solving & quizzes.',
      };
  }
}
