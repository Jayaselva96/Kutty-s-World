import type { VoiceProfile, ContentCategory, AgeGroup } from '@kutty-world/shared-types';

/**
 * Default voice profiles for Kutty's World.
 * Provider voice IDs are configured via backend environment variables or Admin CMS.
 */
export const DEFAULT_VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'tamil_female',
    name: 'Tamil Female Teacher',
    language: 'ta',
    description: 'Warm, natural Tamil female voice for alphabets, stories, and vocabulary.',
    defaultSpeed: 0.95,
    isEnabled: true,
  },
  {
    id: 'english_female',
    name: 'English Female Teacher',
    language: 'en',
    description: 'Clear, friendly English female voice for phonics, stories, and vocabulary.',
    defaultSpeed: 0.95,
    isEnabled: true,
  },
  {
    id: 'character_cute',
    name: 'Cute Character Voice',
    language: 'both',
    description: 'Playful mascot voice for songs, encouragement, and interactive games.',
    defaultSpeed: 1.0,
    isEnabled: true,
  },
];

export const CONTENT_CATEGORIES: Array<{ id: ContentCategory; labelEn: string; labelTa: string }> = [
  { id: 'alphabet', labelEn: 'Alphabets', labelTa: 'எழுத்துக்கள்' },
  { id: 'vocabulary', labelEn: 'Vocabulary', labelTa: 'சொற்களஞ்சியம்' },
  { id: 'song', labelEn: 'Songs', labelTa: 'பாடல்கள்' },
  { id: 'story', labelEn: 'Stories', labelTa: 'கதைகள்' },
  { id: 'video', labelEn: 'Videos', labelTa: 'காணொளிகள்' },
  { id: 'game', labelEn: 'Games', labelTa: 'விளையாட்டுகள்' },
];

export const AGE_GROUPS: AgeGroup[] = ['1-2', '3-4', '5-6', '1-6'];

export const APP_ROUTES = {
  splash: '/',
  onboarding: '/onboarding',
  languageSelect: '/language',
  home: '/home',
  tamil: '/learn/tamil',
  english: '/learn/english',
  songs: '/songs',
  stories: '/stories',
  vocabulary: '/vocabulary',
  games: '/games',
  profile: '/profile',
  parentDashboard: '/parent',
  subscription: '/premium',
  settings: '/settings',
  admin: '/admin',
} as const;
