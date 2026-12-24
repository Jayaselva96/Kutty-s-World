import { Router, type Request, type Response, type NextFunction } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { ChildProfile, LearningItem, Song, Story } from '../models';

export const cmsRouter = Router();

const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must use lowercase letters, numbers, and hyphens');

const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || val.startsWith('/') || val.startsWith('https://') || val.startsWith('http://'),
    'URL must be a relative path or http(s) URL'
  )
  .optional();

const learningItemCreateSchema = z.object({
  slug: slugSchema,
  category: z.enum(['animals', 'colors', 'shapes', 'numbers', 'letters', 'fruits_vegetables']),
  group: z.string().trim().max(40).optional(),
  en: z.string().trim().min(1).max(120),
  ta: z.string().trim().min(1).max(120),
  emoji: z.string().trim().min(1).max(16),
  soundText: z.string().trim().max(120).optional(),
  colorHex: z.string().trim().max(20).optional(),
  image: safeUrlSchema,
  audioUrl: safeUrlSchema,
  ageLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  isPremium: z.boolean().default(false),
  status: z.enum(['published', 'draft']).default('published'),
});

const learningItemUpdateSchema = learningItemCreateSchema.partial().omit({ slug: true });

const storyPageSchema = z.object({
  pageNumber: z.number().int().min(1),
  textEn: z.string().trim().min(1).max(1000),
  textTa: z.string().trim().min(1).max(1000),
  emoji: z.string().trim().max(16).optional(),
  image: safeUrlSchema,
});

const storyCreateSchema = z.object({
  slug: slugSchema,
  titleEn: z.string().trim().min(1).max(160),
  titleTa: z.string().trim().min(1).max(160),
  summaryEn: z.string().trim().min(1).max(500),
  summaryTa: z.string().trim().min(1).max(500),
  moralEn: z.string().trim().max(300).optional(),
  moralTa: z.string().trim().max(300).optional(),
  icon: z.string().trim().max(16).optional(),
  image: safeUrlSchema,
  audioUrl: safeUrlSchema,
  pages: z.array(storyPageSchema).max(30).default([]),
  ageLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  isPremium: z.boolean().default(false),
  status: z.enum(['published', 'draft']).default('published'),
});

const storyUpdateSchema = storyCreateSchema.partial().omit({ slug: true });

const songCreateSchema = z.object({
  slug: slugSchema,
  titleEn: z.string().trim().min(1).max(160),
  titleTa: z.string().trim().min(1).max(160),
  language: z.enum(['ta', 'en', 'both']).default('both'),
  durationSec: z.number().int().min(10).max(1800).default(120),
  icon: z.string().trim().max(16).optional(),
  image: safeUrlSchema,
  audioUrl: safeUrlSchema,
  videoUrl: safeUrlSchema,
  lyricsEn: z.array(z.string().trim().max(300)).max(60).default([]),
  lyricsTa: z.array(z.string().trim().max(300)).max(60).default([]),
  isPremium: z.boolean().default(false),
  status: z.enum(['published', 'draft']).default('published'),
});

const songUpdateSchema = songCreateSchema.partial().omit({ slug: true });

const profileUpdateSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  age: z.number().int().min(1).max(10).optional(),
  ageLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  stars: z.number().int().min(0).max(100000).optional(),
  completedGames: z.array(z.string().trim().max(80)).max(100).optional(),
  completedActivities: z.array(z.string().trim().max(120)).max(200).optional(),
  recentHistory: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(80),
        title: z.string().trim().min(1).max(160),
        category: z.string().trim().min(1).max(80),
        starsEarned: z.number().int().min(0).max(100),
        completedAt: z.string().trim().min(1).max(60),
      })
    )
    .max(50)
    .optional(),
  voiceMode: z.enum(['tamil_female', 'english_female', 'character']).optional(),
  displayLang: z.enum(['both', 'en', 'ta']).optional(),
  isPremium: z.boolean().optional(),
});

function requireDb(_req: Request, res: Response, next: NextFunction): void {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      error: {
        code: 'DB_UNAVAILABLE',
        message: 'MongoDB is not connected. Configure MONGODB_URI and start the database.',
      },
    });
    return;
  }
  next();
}

function sendError(res: Response, err: unknown): void {
  if (err && typeof err === 'object' && 'code' in err && (err as { code: number }).code === 11000) {
    res.status(409).json({
      success: false,
      error: { code: 'DUPLICATE_SLUG', message: 'An item with that slug already exists.' },
    });
    return;
  }
  const message = err instanceof Error ? err.message : 'Unexpected server error';
  res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message } });
}

function parseBody<T>(schema: z.ZodType<T>, body: unknown, res: Response): T | null {
  const result = schema.safeParse(body);
  if (!result.success) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: result.error.issues.map((i) => `${i.path.join('.') || 'body'}: ${i.message}`).join('; '),
      },
    });
    return null;
  }
  return result.data;
}

cmsRouter.use(requireDb);

// --- CMS Summary ---
cmsRouter.get('/cms/summary', async (_req, res) => {
  try {
    const [learningItems, stories, songs, profiles] = await Promise.all([
      LearningItem.countDocuments(),
      Story.countDocuments(),
      Song.countDocuments(),
      ChildProfile.countDocuments(),
    ]);
    res.json({
      success: true,
      data: { learningItems, stories, songs, profiles, dbConnected: true },
    });
  } catch (err) {
    sendError(res, err);
  }
});

// --- Learning Items CRUD ---
cmsRouter.get('/learning-items', async (req, res) => {
  try {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.category === 'string') filter.category = req.query.category;
    if (typeof req.query.group === 'string') filter.group = req.query.group;
    if (typeof req.query.status === 'string') filter.status = req.query.status;
    if (req.query.isPremium === 'true') filter.isPremium = true;
    if (req.query.isPremium === 'false') filter.isPremium = false;
    if (typeof req.query.ageLevel === 'string' && ['1', '2', '3'].includes(req.query.ageLevel)) {
      filter.ageLevel = Number(req.query.ageLevel);
    }

    const items = await LearningItem.find(filter).sort({ category: 1, en: 1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.get('/learning-items/:slug', async (req, res) => {
  try {
    const item = await LearningItem.findOne({ slug: req.params.slug }).lean();
    if (!item) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Learning item not found.' } });
      return;
    }
    res.json({ success: true, data: item });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.post('/learning-items', async (req, res) => {
  const payload = parseBody(learningItemCreateSchema, req.body, res);
  if (!payload) return;
  try {
    const created = await LearningItem.create(payload);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.put('/learning-items/:slug', async (req, res) => {
  const payload = parseBody(learningItemUpdateSchema, req.body, res);
  if (!payload) return;
  try {
    const updated = await LearningItem.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: payload },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Learning item not found.' } });
      return;
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.delete('/learning-items/:slug', async (req, res) => {
  try {
    const deleted = await LearningItem.findOneAndDelete({ slug: req.params.slug }).lean();
    if (!deleted) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Learning item not found.' } });
      return;
    }
    res.json({ success: true, data: { slug: req.params.slug, deleted: true } });
  } catch (err) {
    sendError(res, err);
  }
});

// --- Stories CRUD ---
cmsRouter.get('/stories', async (req, res) => {
  try {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.status === 'string') filter.status = req.query.status;
    if (req.query.isPremium === 'true') filter.isPremium = true;
    if (req.query.isPremium === 'false') filter.isPremium = false;

    const stories = await Story.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: stories });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.get('/stories/:slug', async (req, res) => {
  try {
    const story = await Story.findOne({ slug: req.params.slug }).lean();
    if (!story) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Story not found.' } });
      return;
    }
    res.json({ success: true, data: story });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.post('/stories', async (req, res) => {
  const payload = parseBody(storyCreateSchema, req.body, res);
  if (!payload) return;
  try {
    const created = await Story.create(payload);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.put('/stories/:slug', async (req, res) => {
  const payload = parseBody(storyUpdateSchema, req.body, res);
  if (!payload) return;
  try {
    const updated = await Story.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: payload },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Story not found.' } });
      return;
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.delete('/stories/:slug', async (req, res) => {
  try {
    const deleted = await Story.findOneAndDelete({ slug: req.params.slug }).lean();
    if (!deleted) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Story not found.' } });
      return;
    }
    res.json({ success: true, data: { slug: req.params.slug, deleted: true } });
  } catch (err) {
    sendError(res, err);
  }
});

// --- Songs CRUD ---
cmsRouter.get('/songs', async (req, res) => {
  try {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.language === 'string' && ['ta', 'en', 'both'].includes(req.query.language)) {
      filter.language = req.query.language;
    }
    if (typeof req.query.status === 'string') filter.status = req.query.status;
    if (req.query.isPremium === 'true') filter.isPremium = true;
    if (req.query.isPremium === 'false') filter.isPremium = false;

    const songs = await Song.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: songs });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.get('/songs/:slug', async (req, res) => {
  try {
    const song = await Song.findOne({ slug: req.params.slug }).lean();
    if (!song) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Song not found.' } });
      return;
    }
    res.json({ success: true, data: song });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.post('/songs', async (req, res) => {
  const payload = parseBody(songCreateSchema, req.body, res);
  if (!payload) return;
  try {
    const created = await Song.create(payload);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.put('/songs/:slug', async (req, res) => {
  const payload = parseBody(songUpdateSchema, req.body, res);
  if (!payload) return;
  try {
    const updated = await Song.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: payload },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Song not found.' } });
      return;
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.delete('/songs/:slug', async (req, res) => {
  try {
    const deleted = await Song.findOneAndDelete({ slug: req.params.slug }).lean();
    if (!deleted) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Song not found.' } });
      return;
    }
    res.json({ success: true, data: { slug: req.params.slug, deleted: true } });
  } catch (err) {
    sendError(res, err);
  }
});

// --- Default Child Profile ---
cmsRouter.get('/profile', async (_req, res) => {
  try {
    let profile = await ChildProfile.findOne().sort({ createdAt: 1 }).lean();
    if (!profile) {
      const created = await ChildProfile.create({ name: 'Kutty', age: 3, ageLevel: 1, stars: 12 });
      profile = created.toObject();
    }
    res.json({ success: true, data: profile });
  } catch (err) {
    sendError(res, err);
  }
});

cmsRouter.put('/profile', async (req, res) => {
  const payload = parseBody(profileUpdateSchema, req.body, res);
  if (!payload) return;
  try {
    const existing = await ChildProfile.findOne().sort({ createdAt: 1 });
    if (!existing) {
      const created = await ChildProfile.create({ name: 'Kutty', age: 3, ageLevel: 1, ...payload });
      res.json({ success: true, data: created });
      return;
    }
    const updated = await ChildProfile.findByIdAndUpdate(
      existing._id,
      { $set: payload },
      { new: true, runValidators: true }
    ).lean();
    res.json({ success: true, data: updated });
  } catch (err) {
    sendError(res, err);
  }
});
