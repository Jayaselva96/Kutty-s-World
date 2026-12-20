export type Language = 'ta' | 'en';

export type ContentCategory =
  | 'alphabet'
  | 'vocabulary'
  | 'song'
  | 'story'
  | 'video'
  | 'game';

export type AgeGroup = '1-2' | '3-4' | '5-6' | '1-6';

export type PublicationStatus = 'draft' | 'pending_review' | 'published' | 'unpublished';

export type SubscriptionTier = 'free' | 'premium';

export type UserRole = 'parent' | 'admin' | 'editor';

export type VoiceProfileId = 'tamil_female' | 'english_female' | 'character_cute';

export interface VoiceProfile {
  id: VoiceProfileId;
  name: string;
  language: Language | 'both';
  description: string;
  providerVoiceId?: string;
  defaultSpeed: number;
  isEnabled: boolean;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  language: Language;
  category: ContentCategory;
  thumbnailUrl: string;
  audioUrl?: string;
  videoUrl?: string;
  isPremium: boolean;
  durationSeconds: number;
  ageSuitability: AgeGroup;
  status: PublicationStatus;
  voiceProfileId?: VoiceProfileId;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StoryPage {
  pageNumber: number;
  text: string;
  imageUrl?: string;
  imagePrompt?: string;
  audioUrl?: string;
}

export interface StoryContent extends ContentItem {
  category: 'story';
  moral?: string;
  pages: StoryPage[];
}

export interface ChildProfile {
  id: string;
  parentId: string;
  displayName: string;
  avatarId: string;
  preferredLanguage: Language;
  ageGroup: AgeGroup;
  screenTimeLimitMinutes?: number;
  createdAt: string;
}

export interface ParentAccount {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  subscriptionTier: SubscriptionTier;
  subscriptionExpiresAt?: string;
  parentalConsentGivenAt?: string;
  createdAt: string;
}

export interface LearningProgress {
  id: string;
  childId: string;
  contentId: string;
  category: ContentCategory;
  language: Language;
  completed: boolean;
  progressPercent: number;
  lastAccessedAt: string;
}

export interface SubscriptionStatus {
  tier: SubscriptionTier;
  isActive: boolean;
  provider?: 'google_play' | 'razorpay' | 'none';
  expiresAt?: string;
  autoRenew: boolean;
}

export type GenerationJobStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface AIGenerationJob {
  id: string;
  type: 'story' | 'song' | 'image' | 'video';
  language: Language;
  status: GenerationJobStatus;
  prompt: Record<string, unknown>;
  output?: Record<string, unknown>;
  errorMessage?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
