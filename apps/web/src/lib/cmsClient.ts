'use client';

import {
  DEFAULT_SONGS,
  DEFAULT_STORIES,
  findDefaultSong,
  findDefaultStory,
  type CmsLearningItemRecord,
  type SongRecord,
  type StoryRecord,
} from '@/data/mediaCatalog';
import { ANIMALS_DATA, COLORS_DATA, FRUITS_VEGETABLES_DATA, SHAPES_DATA } from '@/data/learningData';
import type { KuttyProgressState } from './progressStore';

export type DataSource = 'api' | 'local';

export interface CmsSummary {
  learningItems: number;
  stories: number;
  songs: number;
  profiles: number;
  dbConnected: boolean;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: { code?: string; message?: string };
}

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1').replace(
  /\/+$/,
  ''
);

async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 2500
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });
    const json = (await res.json()) as ApiEnvelope<T>;
    if (!res.ok || !json.success || json.data === undefined) {
      return { ok: false, error: json.error?.message ?? `Request failed (${res.status})` };
    }
    return { ok: true, data: json.data };
  } catch (err) {
    const msg =
      err instanceof Error && err.name === 'AbortError'
        ? 'Backend request timed out.'
        : 'Backend API is not reachable.';
    return { ok: false, error: msg };
  } finally {
    clearTimeout(timer);
  }
}

export function getDefaultLearningItems(): CmsLearningItemRecord[] {
  return [
    ...ANIMALS_DATA.map((a) => ({
      slug: a.id,
      category: 'animals' as const,
      group: a.group,
      en: a.en,
      ta: a.ta,
      emoji: a.emoji,
      soundText: a.soundText,
      image: a.image,
      ageLevel: 1 as const,
      isPremium: Boolean(a.isPremium),
      status: 'published' as const,
    })),
    ...COLORS_DATA.map((c) => ({
      slug: c.id,
      category: 'colors' as const,
      en: c.en,
      ta: c.ta,
      emoji: c.emoji,
      colorHex: c.colorHex,
      ageLevel: 1 as const,
      isPremium: Boolean(c.isPremium),
      status: 'published' as const,
    })),
    ...SHAPES_DATA.map((s) => ({
      slug: s.id,
      category: 'shapes' as const,
      en: s.en,
      ta: s.ta,
      emoji: s.emoji,
      colorHex: s.colorHex,
      ageLevel: 1 as const,
      isPremium: Boolean(s.isPremium),
      status: 'published' as const,
    })),
    ...FRUITS_VEGETABLES_DATA.map((f) => ({
      slug: f.id,
      category: 'fruits_vegetables' as const,
      group: f.group,
      en: f.en,
      ta: f.ta,
      emoji: f.emoji,
      image: f.image,
      ageLevel: 2 as const,
      isPremium: Boolean(f.isPremium),
      status: 'published' as const,
    })),
  ];
}

export async function fetchStories(): Promise<{ items: StoryRecord[]; source: DataSource }> {
  const res = await apiFetch<StoryRecord[]>('/stories');
  if (res.ok && res.data.length > 0) {
    return { items: res.data, source: 'api' };
  }
  return { items: DEFAULT_STORIES, source: 'local' };
}

export async function fetchStory(slug: string): Promise<{ item: StoryRecord; source: DataSource }> {
  const res = await apiFetch<StoryRecord>(`/stories/${encodeURIComponent(slug)}`);
  if (res.ok && res.data) {
    return { item: res.data, source: 'api' };
  }
  return { item: findDefaultStory(slug), source: 'local' };
}

export async function fetchSongs(): Promise<{ items: SongRecord[]; source: DataSource }> {
  const res = await apiFetch<SongRecord[]>('/songs');
  if (res.ok && res.data.length > 0) {
    return { items: res.data, source: 'api' };
  }
  return { items: DEFAULT_SONGS, source: 'local' };
}

export async function fetchSong(slug: string): Promise<{ item: SongRecord; source: DataSource }> {
  const res = await apiFetch<SongRecord>(`/songs/${encodeURIComponent(slug)}`);
  if (res.ok && res.data) {
    return { item: res.data, source: 'api' };
  }
  return { item: findDefaultSong(slug), source: 'local' };
}

export async function fetchLearningItems(
  category?: string
): Promise<{ items: CmsLearningItemRecord[]; source: DataSource }> {
  const qs = category ? `?category=${encodeURIComponent(category)}` : '';
  const res = await apiFetch<CmsLearningItemRecord[]>(`/learning-items${qs}`);
  if (res.ok && res.data.length > 0) {
    return { items: res.data, source: 'api' };
  }
  const fallback = getDefaultLearningItems();
  return {
    items: category ? fallback.filter((i) => i.category === category) : fallback,
    source: 'local',
  };
}

export async function fetchCmsSummary(): Promise<CmsSummary> {
  const res = await apiFetch<CmsSummary>('/cms/summary');
  if (res.ok) return res.data;
  return {
    learningItems: getDefaultLearningItems().length,
    stories: DEFAULT_STORIES.length,
    songs: DEFAULT_SONGS.length,
    profiles: 1,
    dbConnected: false,
  };
}

export async function createStory(payload: Partial<StoryRecord>) {
  return apiFetch<StoryRecord>('/stories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteStory(slug: string) {
  return apiFetch<{ slug: string; deleted: boolean }>(`/stories/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
  });
}

export async function createSong(payload: Partial<SongRecord>) {
  return apiFetch<SongRecord>('/songs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteSong(slug: string) {
  return apiFetch<{ slug: string; deleted: boolean }>(`/songs/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
  });
}

export async function createLearningItem(payload: Partial<CmsLearningItemRecord>) {
  return apiFetch<CmsLearningItemRecord>('/learning-items', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteLearningItem(slug: string) {
  return apiFetch<{ slug: string; deleted: boolean }>(
    `/learning-items/${encodeURIComponent(slug)}`,
    { method: 'DELETE' }
  );
}

export async function syncProfileToBackend(progress: KuttyProgressState): Promise<boolean> {
  const res = await apiFetch('/profile', {
    method: 'PUT',
    body: JSON.stringify({
      name: progress.childName,
      age: progress.childAge,
      ageLevel: progress.ageLevel,
      stars: progress.stars,
      completedGames: progress.completedGames,
      completedActivities: progress.completedActivities,
      recentHistory: progress.recentHistory.slice(0, 20),
      voiceMode: progress.voiceMode,
      displayLang: progress.displayLang,
      isPremium: progress.isPremium,
    }),
  });
  return res.ok;
}
