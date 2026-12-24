import mongoose, { Schema, type Document } from 'mongoose';

export interface ILearningItem extends Document {
  slug: string;
  category: 'animals' | 'colors' | 'shapes' | 'numbers' | 'letters' | 'fruits_vegetables';
  group?: string;
  en: string;
  ta: string;
  emoji: string;
  soundText?: string;
  colorHex?: string;
  image?: string;
  audioUrl?: string;
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
  status: 'published' | 'draft';
}

const learningItemSchema = new Schema<ILearningItem>(
  {
    slug: { type: String, required: true, unique: true },
    category: {
      type: String,
      required: true,
      enum: ['animals', 'colors', 'shapes', 'numbers', 'letters', 'fruits_vegetables'],
      index: true,
    },
    group: { type: String },
    en: { type: String, required: true },
    ta: { type: String, required: true },
    emoji: { type: String, required: true },
    soundText: { type: String },
    colorHex: { type: String },
    image: { type: String },
    audioUrl: { type: String },
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    isPremium: { type: Boolean, default: false },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
  },
  { timestamps: true }
);

export interface IStoryPage {
  pageNumber: number;
  textEn: string;
  textTa: string;
  emoji?: string;
  image?: string;
}

const storyPageSchema = new Schema<IStoryPage>(
  {
    pageNumber: { type: Number, required: true },
    textEn: { type: String, required: true },
    textTa: { type: String, required: true },
    emoji: { type: String },
    image: { type: String },
  },
  { _id: false }
);

export interface IStory extends Document {
  slug: string;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  moralEn?: string;
  moralTa?: string;
  icon?: string;
  image?: string;
  audioUrl?: string;
  pages: IStoryPage[];
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
  status: 'published' | 'draft';
}

const storySchema = new Schema<IStory>(
  {
    slug: { type: String, required: true, unique: true },
    titleEn: { type: String, required: true },
    titleTa: { type: String, required: true },
    summaryEn: { type: String, required: true },
    summaryTa: { type: String, required: true },
    moralEn: { type: String },
    moralTa: { type: String },
    icon: { type: String },
    image: { type: String },
    audioUrl: { type: String },
    pages: { type: [storyPageSchema], default: [] },
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    isPremium: { type: Boolean, default: false },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
  },
  { timestamps: true }
);

export interface ISong extends Document {
  slug: string;
  titleEn: string;
  titleTa: string;
  language: 'ta' | 'en' | 'both';
  durationSec: number;
  icon?: string;
  image?: string;
  audioUrl?: string;
  videoUrl?: string;
  lyricsEn: string[];
  lyricsTa: string[];
  isPremium: boolean;
  status: 'published' | 'draft';
}

const songSchema = new Schema<ISong>(
  {
    slug: { type: String, required: true, unique: true },
    titleEn: { type: String, required: true },
    titleTa: { type: String, required: true },
    language: { type: String, enum: ['ta', 'en', 'both'], default: 'both' },
    durationSec: { type: Number, default: 120 },
    icon: { type: String },
    image: { type: String },
    audioUrl: { type: String },
    videoUrl: { type: String },
    lyricsEn: { type: [String], default: [] },
    lyricsTa: { type: [String], default: [] },
    isPremium: { type: Boolean, default: false },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
  },
  { timestamps: true }
);

export interface IParent extends Document {
  fullName: string;
  email: string;
  passwordHash: string;
  role: 'parent' | 'admin';
  acceptedTermsAt: Date;
  activeChildId?: mongoose.Types.ObjectId;
  tokenVersion: number;
  resetPasswordTokenHash?: string;
  resetPasswordExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const parentSchema = new Schema<IParent>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['parent', 'admin'], default: 'parent' },
    acceptedTermsAt: { type: Date, required: true },
    activeChildId: { type: Schema.Types.ObjectId, ref: 'ChildProfile' },
    tokenVersion: { type: Number, default: 0 },
    resetPasswordTokenHash: { type: String, select: false },
    resetPasswordExpiresAt: { type: Date, select: false },
  },
  { timestamps: true }
);

export interface IActivityRecord {
  id: string;
  title: string;
  category: string;
  starsEarned: number;
  completedAt: string;
}

const activityRecordSchema = new Schema<IActivityRecord>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    starsEarned: { type: Number, default: 1 },
    completedAt: { type: String, required: true },
  },
  { _id: false }
);

export interface IChildProfile extends Document {
  parentId?: mongoose.Types.ObjectId;
  name: string;
  age: number;
  ageLevel: 1 | 2 | 3;
  avatar: string;
  stars: number;
  completedGames: string[];
  completedActivities: string[];
  recentHistory: IActivityRecord[];
  voiceMode: 'tamil_female' | 'english_female' | 'character';
  displayLang: 'both' | 'en' | 'ta';
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const childProfileSchema = new Schema<IChildProfile>(
  {
    parentId: { type: Schema.Types.ObjectId, ref: 'Parent', index: true },
    name: { type: String, required: true, trim: true, default: 'Kutty', maxlength: 60 },
    age: { type: Number, min: 1, max: 10, default: 3 },
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    avatar: { type: String, default: '😊', maxlength: 16 },
    stars: { type: Number, min: 0, default: 0 },
    completedGames: { type: [String], default: [] },
    completedActivities: { type: [String], default: [] },
    recentHistory: { type: [activityRecordSchema], default: [] },
    voiceMode: {
      type: String,
      enum: ['tamil_female', 'english_female', 'character'],
      default: 'english_female',
    },
    displayLang: { type: String, enum: ['both', 'en', 'ta'], default: 'both' },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

childProfileSchema.index({ parentId: 1, createdAt: 1 });

export interface ILearningProgress extends Document {
  parentId: mongoose.Types.ObjectId;
  childId: mongoose.Types.ObjectId;
  stars: number;
  completedActivities: string[];
  completedGames: string[];
  storiesRead: string[];
  songsCompleted: string[];
  recentHistory: IActivityRecord[];
  createdAt: Date;
  updatedAt: Date;
}

const learningProgressSchema = new Schema<ILearningProgress>(
  {
    parentId: { type: Schema.Types.ObjectId, ref: 'Parent', required: true, index: true },
    childId: {
      type: Schema.Types.ObjectId,
      ref: 'ChildProfile',
      required: true,
      unique: true,
      index: true,
    },
    stars: { type: Number, min: 0, default: 0 },
    completedActivities: { type: [String], default: [] },
    completedGames: { type: [String], default: [] },
    storiesRead: { type: [String], default: [] },
    songsCompleted: { type: [String], default: [] },
    recentHistory: { type: [activityRecordSchema], default: [] },
  },
  { timestamps: true }
);

learningProgressSchema.index({ parentId: 1, childId: 1 }, { unique: true });

export const LearningItem =
  mongoose.models.LearningItem || mongoose.model<ILearningItem>('LearningItem', learningItemSchema);

export const Story = mongoose.models.Story || mongoose.model<IStory>('Story', storySchema);

export const Song = mongoose.models.Song || mongoose.model<ISong>('Song', songSchema);

export const Parent = mongoose.models.Parent || mongoose.model<IParent>('Parent', parentSchema);

export const ChildProfile =
  mongoose.models.ChildProfile || mongoose.model<IChildProfile>('ChildProfile', childProfileSchema);

export const LearningProgress =
  mongoose.models.LearningProgress ||
  mongoose.model<ILearningProgress>('LearningProgress', learningProgressSchema);
