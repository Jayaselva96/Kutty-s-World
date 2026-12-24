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
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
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
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export interface IStory extends Document {
  slug: string;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  image?: string;
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
}

const storySchema = new Schema<IStory>(
  {
    slug: { type: String, required: true, unique: true },
    titleEn: { type: String, required: true },
    titleTa: { type: String, required: true },
    summaryEn: { type: String, required: true },
    summaryTa: { type: String, required: true },
    image: { type: String },
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export interface ISong extends Document {
  slug: string;
  titleEn: string;
  titleTa: string;
  language: 'ta' | 'en' | 'both';
  durationSec: number;
  image?: string;
  isPremium: boolean;
}

const songSchema = new Schema<ISong>(
  {
    slug: { type: String, required: true, unique: true },
    titleEn: { type: String, required: true },
    titleTa: { type: String, required: true },
    language: { type: String, enum: ['ta', 'en', 'both'], default: 'both' },
    durationSec: { type: Number, default: 120 },
    image: { type: String },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export interface IChildProfile extends Document {
  name: string;
  age: number;
  ageLevel: 1 | 2 | 3;
  stars: number;
  completedGames: string[];
  voiceMode: 'tamil_female' | 'english_female' | 'character';
  displayLang: 'both' | 'en' | 'ta';
  isPremium: boolean;
}

const childProfileSchema = new Schema<IChildProfile>(
  {
    name: { type: String, required: true, default: 'Kutty' },
    age: { type: Number, default: 3 },
    ageLevel: { type: Number, enum: [1, 2, 3], default: 1 },
    stars: { type: Number, default: 0 },
    completedGames: { type: [String], default: [] },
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

export const LearningItem =
  mongoose.models.LearningItem || mongoose.model<ILearningItem>('LearningItem', learningItemSchema);

export const Story = mongoose.models.Story || mongoose.model<IStory>('Story', storySchema);

export const Song = mongoose.models.Song || mongoose.model<ISong>('Song', songSchema);

export const ChildProfile =
  mongoose.models.ChildProfile || mongoose.model<IChildProfile>('ChildProfile', childProfileSchema);
