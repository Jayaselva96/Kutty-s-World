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
  childId?: string;
  childName: string;
  childAge: number;
  ageLevel: AgeLevel;
  avatar?: string;
  stars: number;
  completedGames: string[];
  completedActivities: string[];
  storiesRead: string[];
  songsCompleted: string[];
  recentHistory: ActivityRecord[];
  voiceMode: VoiceMode;
  muted: boolean;
  isPremium: boolean;
  displayLang: 'both' | 'en' | 'ta';
}

export interface RemoteProgressPayload {
  stars: number;
  completedActivities: string[];
  completedGames: string[];
  storiesRead: string[];
  songsCompleted: string[];
  recentHistory: ActivityRecord[];
}

const GUEST_STORAGE_KEY = 'kutty-world-progress-v1';

export const DEFAULT_PROGRESS: KuttyProgressState = {
  childName: 'Kutty',
  childAge: 3,
  ageLevel: 1,
  avatar: '😊',
  stars: 0,
  completedGames: [],
  completedActivities: [],
  storiesRead: [],
  songsCompleted: [],
  recentHistory: [],
  voiceMode: 'english_female',
  muted: false,
  isPremium: false,
  displayLang: 'both',
};

let activeAuthChildId: string | null = null;
let activeAuthState: KuttyProgressState | null = null;
let remoteSyncTimer: ReturnType<typeof setTimeout> | null = null;
let remoteSyncHandler: ((childId: string, state: KuttyProgressState) => void) | null = null;

function normalizeState(raw: Partial<KuttyProgressState>): KuttyProgressState {
  return {
    ...DEFAULT_PROGRESS,
    ...raw,
    completedGames: Array.isArray(raw.completedGames) ? raw.completedGames : [],
    completedActivities: Array.isArray(raw.completedActivities) ? raw.completedActivities : [],
    storiesRead: Array.isArray(raw.storiesRead) ? raw.storiesRead : [],
    songsCompleted: Array.isArray(raw.songsCompleted) ? raw.songsCompleted : [],
    recentHistory: Array.isArray(raw.recentHistory) ? raw.recentHistory : [],
  };
}

function emitProgressUpdated(next: KuttyProgressState): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('kutty-progress-updated', { detail: next }));
}

export function registerRemoteSync(
  handler: ((childId: string, state: KuttyProgressState) => void) | null
): void {
  remoteSyncHandler = handler;
}

export function hydrateAuthenticatedProgress(state: KuttyProgressState): void {
  if (!state.childId) return;
  if (remoteSyncTimer) {
    clearTimeout(remoteSyncTimer);
    remoteSyncTimer = null;
  }
  activeAuthChildId = state.childId;
  activeAuthState = normalizeState(state);
  emitProgressUpdated(activeAuthState);
}

export function clearAuthenticatedProgress(): void {
  if (remoteSyncTimer) {
    clearTimeout(remoteSyncTimer);
    remoteSyncTimer = null;
  }
  activeAuthChildId = null;
  activeAuthState = null;
  emitProgressUpdated(loadGuestProgress());
}

export function loadGuestProgress(): KuttyProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return normalizeState(JSON.parse(raw) as Partial<KuttyProgressState>);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function getGuestProgressForMigration(): RemoteProgressPayload | null {
  const guest = loadGuestProgress();
  const hasData =
    guest.stars > 0 ||
    guest.completedActivities.length > 0 ||
    guest.completedGames.length > 0 ||
    guest.storiesRead.length > 0 ||
    guest.songsCompleted.length > 0 ||
    guest.recentHistory.length > 0;
  if (!hasData) return null;
  return {
    stars: guest.stars,
    completedActivities: guest.completedActivities,
    completedGames: guest.completedGames,
    storiesRead: guest.storiesRead,
    songsCompleted: guest.songsCompleted,
    recentHistory: guest.recentHistory.slice(0, 50),
  };
}

export function clearGuestProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(GUEST_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadProgress(): KuttyProgressState {
  if (activeAuthChildId && activeAuthState) {
    return activeAuthState;
  }
  return loadGuestProgress();
}

export function saveProgress(next: KuttyProgressState, skipRemote = false): KuttyProgressState {
  const normalized = normalizeState(next);

  if (activeAuthChildId && activeAuthState) {
    activeAuthState = { ...normalized, childId: activeAuthChildId };
    emitProgressUpdated(activeAuthState);

    if (!skipRemote && remoteSyncHandler) {
      const targetChildId = activeAuthChildId;
      const snapshot = activeAuthState;
      if (remoteSyncTimer) clearTimeout(remoteSyncTimer);
      remoteSyncTimer = setTimeout(() => {
        remoteSyncHandler?.(targetChildId, snapshot);
      }, 450);
    }
    return activeAuthState;
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore storage errors
    }
    emitProgressUpdated(normalized);
  }
  return normalized;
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
  gameId?: string,
  meta?: { storySlug?: string; songSlug?: string; activityKey?: string }
): KuttyProgressState {
  return updateProgress((prev) => {
    const completedGames =
      gameId && !prev.completedGames.includes(gameId)
        ? [...prev.completedGames, gameId]
        : prev.completedGames;

    const storiesRead =
      meta?.storySlug && !prev.storiesRead.includes(meta.storySlug)
        ? [...prev.storiesRead, meta.storySlug]
        : prev.storiesRead;

    const songsCompleted =
      meta?.songSlug && !prev.songsCompleted.includes(meta.songSlug)
        ? [...prev.songsCompleted, meta.songSlug]
        : prev.songsCompleted;

    const activityKey = meta?.activityKey ?? `${category}:${title}`;
    const completedActivities = !prev.completedActivities.includes(activityKey)
      ? [...prev.completedActivities, activityKey].slice(-250)
      : prev.completedActivities;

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
      completedActivities,
      storiesRead,
      songsCompleted,
      recentHistory: [record, ...prev.recentHistory].slice(0, 50),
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
