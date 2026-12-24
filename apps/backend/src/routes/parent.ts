import { Router, type Response } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { ChildProfile, LearningProgress, Parent } from '../models';
import { requireAuth, requireDb, type AuthenticatedRequest } from '../middleware/auth';
import { serializeChild, serializeProgress } from './auth';

export const parentRouter = Router();

const childCreateSchema = z.object({
  name: z.string().trim().min(1, 'Child name is required').max(60),
  age: z.number().int().min(1).max(10).default(3),
  ageLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  avatar: z.string().trim().max(16).default('😊'),
  voiceMode: z.enum(['tamil_female', 'english_female', 'character']).default('english_female'),
  displayLang: z.enum(['both', 'en', 'ta']).default('both'),
  setAsActive: z.boolean().default(true),
});

const childUpdateSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  age: z.number().int().min(1).max(10).optional(),
  ageLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  avatar: z.string().trim().max(16).optional(),
  voiceMode: z.enum(['tamil_female', 'english_female', 'character']).optional(),
  displayLang: z.enum(['both', 'en', 'ta']).optional(),
});

const activityRecordSchema = z.object({
  id: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(160),
  category: z.string().trim().min(1).max(80),
  starsEarned: z.number().int().min(0).max(50),
  completedAt: z.string().trim().min(1).max(60),
});

const progressSyncSchema = z.object({
  stars: z.number().int().min(0).max(100000).optional(),
  completedActivities: z.array(z.string().trim().max(120)).max(300).optional(),
  completedGames: z.array(z.string().trim().max(80)).max(150).optional(),
  storiesRead: z.array(z.string().trim().max(100)).max(300).optional(),
  songsCompleted: z.array(z.string().trim().max(100)).max(300).optional(),
  recentHistory: z.array(activityRecordSchema).max(50).optional(),
});

const recordActivitySchema = z.object({
  title: z.string().trim().min(1).max(160),
  category: z.string().trim().min(1).max(80),
  starsEarned: z.number().int().min(0).max(50).default(1),
  gameId: z.string().trim().max(80).optional(),
  storySlug: z.string().trim().max(100).optional(),
  songSlug: z.string().trim().max(100).optional(),
  activityKey: z.string().trim().max(120).optional(),
});

function parseBody<T>(schema: z.ZodType<T>, body: unknown, res: Response): T | null {
  const result = schema.safeParse(body);
  if (!result.success) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: result.error.issues[0]?.message ?? 'Invalid request data.',
      },
    });
    return null;
  }
  return result.data;
}

function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

parentRouter.use(requireDb, requireAuth);

// GET /api/v1/children
parentRouter.get('/children', async (req: AuthenticatedRequest, res) => {
  try {
    const parent = await Parent.findById(req.auth!.parentId);
    if (!parent) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Parent account not found.' } });
      return;
    }
    const children = await ChildProfile.find({ parentId: req.auth!.parentId }).sort({ createdAt: 1 });
    res.json({
      success: true,
      data: {
        children: children.map(serializeChild),
        activeChildId: parent.activeChildId ? parent.activeChildId.toString() : children[0]?._id.toString() ?? null,
      },
    });
  } catch (err) {
    console.error('[children/list] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to load children.' } });
  }
});

// POST /api/v1/children
parentRouter.post('/children', async (req: AuthenticatedRequest, res) => {
  const payload = parseBody(childCreateSchema, req.body, res);
  if (!payload) return;

  try {
    const count = await ChildProfile.countDocuments({ parentId: req.auth!.parentId });
    if (count >= 10) {
      res.status(400).json({
        success: false,
        error: { code: 'LIMIT_REACHED', message: 'You can add up to 10 child profiles per parent account.' },
      });
      return;
    }

    const childAge = payload.age ?? 3;
    const derivedLevel: 1 | 2 | 3 =
      payload.ageLevel ?? (childAge <= 2 ? 1 : childAge <= 4 ? 2 : 3);

    const child = await ChildProfile.create({
      parentId: new mongoose.Types.ObjectId(req.auth!.parentId),
      name: payload.name,
      age: childAge,
      ageLevel: derivedLevel,
      avatar: payload.avatar,
      voiceMode: payload.voiceMode,
      displayLang: payload.displayLang,
      stars: 0,
      isPremium: false,
    });

    const progress = await LearningProgress.create({
      parentId: new mongoose.Types.ObjectId(req.auth!.parentId),
      childId: child._id,
      stars: 0,
      completedActivities: [],
      completedGames: [],
      storiesRead: [],
      songsCompleted: [],
      recentHistory: [],
    });

    if (payload.setAsActive) {
      await Parent.findByIdAndUpdate(req.auth!.parentId, { activeChildId: child._id });
    }

    res.status(201).json({
      success: true,
      data: {
        child: serializeChild(child),
        progress: serializeProgress(progress),
      },
    });
  } catch (err) {
    console.error('[children/create] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to add child profile.' } });
  }
});

// PUT /api/v1/children/:childId
parentRouter.put('/children/:childId', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }
  const payload = parseBody(childUpdateSchema, req.body, res);
  if (!payload) return;

  try {
    const updated = await ChildProfile.findOneAndUpdate(
      { _id: childId, parentId: req.auth!.parentId },
      { $set: payload },
      { new: true, runValidators: true }
    );
    if (!updated) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }
    res.json({ success: true, data: { child: serializeChild(updated) } });
  } catch (err) {
    console.error('[children/update] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to update child profile.' } });
  }
});

// DELETE /api/v1/children/:childId
parentRouter.delete('/children/:childId', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }

  try {
    const total = await ChildProfile.countDocuments({ parentId: req.auth!.parentId });
    if (total <= 1) {
      res.status(400).json({
        success: false,
        error: { code: 'LAST_CHILD', message: 'You need at least one child profile in your account.' },
      });
      return;
    }

    const deleted = await ChildProfile.findOneAndDelete({
      _id: childId,
      parentId: req.auth!.parentId,
    });
    if (!deleted) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }

    await LearningProgress.deleteOne({ childId: deleted._id, parentId: req.auth!.parentId });

    const remaining = await ChildProfile.findOne({ parentId: req.auth!.parentId }).sort({ createdAt: 1 });
    await Parent.findByIdAndUpdate(req.auth!.parentId, {
      activeChildId: remaining ? remaining._id : undefined,
    });

    res.json({
      success: true,
      data: {
        deletedId: childId,
        activeChildId: remaining ? remaining._id.toString() : null,
      },
    });
  } catch (err) {
    console.error('[children/delete] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to delete child profile.' } });
  }
});

// PUT /api/v1/children/:childId/select
parentRouter.put('/children/:childId/select', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }

  try {
    const child = await ChildProfile.findOne({ _id: childId, parentId: req.auth!.parentId });
    if (!child) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }

    await Parent.findByIdAndUpdate(req.auth!.parentId, { activeChildId: child._id });

    let progress = await LearningProgress.findOne({
      parentId: req.auth!.parentId,
      childId: child._id,
    });
    if (!progress) {
      progress = await LearningProgress.create({
        parentId: new mongoose.Types.ObjectId(req.auth!.parentId),
        childId: child._id,
        stars: child.stars ?? 0,
        completedActivities: [],
        completedGames: [],
        storiesRead: [],
        songsCompleted: [],
        recentHistory: [],
      });
    }

    res.json({
      success: true,
      data: {
        activeChildId: child._id.toString(),
        child: serializeChild(child),
        progress: serializeProgress(progress),
      },
    });
  } catch (err) {
    console.error('[children/select] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to switch child profile.' } });
  }
});

// GET /api/v1/progress/:childId
parentRouter.get('/progress/:childId', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }

  try {
    const child = await ChildProfile.findOne({ _id: childId, parentId: req.auth!.parentId });
    if (!child) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }

    let progress = await LearningProgress.findOne({
      parentId: req.auth!.parentId,
      childId: child._id,
    });
    if (!progress) {
      progress = await LearningProgress.create({
        parentId: new mongoose.Types.ObjectId(req.auth!.parentId),
        childId: child._id,
        stars: child.stars ?? 0,
        completedActivities: [],
        completedGames: [],
        storiesRead: [],
        songsCompleted: [],
        recentHistory: [],
      });
    }

    res.json({ success: true, data: { progress: serializeProgress(progress) } });
  } catch (err) {
    console.error('[progress/get] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to load progress.' } });
  }
});

// PUT /api/v1/progress/:childId
parentRouter.put('/progress/:childId', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }
  const payload = parseBody(progressSyncSchema, req.body, res);
  if (!payload) return;

  try {
    const child = await ChildProfile.findOne({ _id: childId, parentId: req.auth!.parentId });
    if (!child) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }

    const updateSet: Record<string, unknown> = {};
    if (typeof payload.stars === 'number') updateSet.stars = payload.stars;
    if (payload.completedActivities) updateSet.completedActivities = Array.from(new Set(payload.completedActivities));
    if (payload.completedGames) updateSet.completedGames = Array.from(new Set(payload.completedGames));
    if (payload.storiesRead) updateSet.storiesRead = Array.from(new Set(payload.storiesRead));
    if (payload.songsCompleted) updateSet.songsCompleted = Array.from(new Set(payload.songsCompleted));
    if (payload.recentHistory) updateSet.recentHistory = payload.recentHistory.slice(0, 50);

    const progress = await LearningProgress.findOneAndUpdate(
      { parentId: req.auth!.parentId, childId: child._id },
      { $set: updateSet },
      { new: true, upsert: true, runValidators: true }
    );

    if (typeof payload.stars === 'number') {
      child.stars = payload.stars;
      await child.save();
    }

    res.json({ success: true, data: { progress: serializeProgress(progress) } });
  } catch (err) {
    console.error('[progress/put] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to save progress.' } });
  }
});

// POST /api/v1/progress/:childId/activity
parentRouter.post('/progress/:childId/activity', async (req: AuthenticatedRequest, res) => {
  const { childId } = req.params;
  if (!isValidObjectId(childId)) {
    res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Invalid child ID.' } });
    return;
  }
  const payload = parseBody(recordActivitySchema, req.body, res);
  if (!payload) return;

  try {
    const child = await ChildProfile.findOne({ _id: childId, parentId: req.auth!.parentId });
    if (!child) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Child profile not found.' } });
      return;
    }

    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: payload.title,
      category: payload.category,
      starsEarned: payload.starsEarned,
      completedAt: new Date().toISOString(),
    };

    const addToSet: Record<string, string> = {};
    if (payload.gameId) addToSet.completedGames = payload.gameId;
    if (payload.storySlug) addToSet.storiesRead = payload.storySlug;
    if (payload.songSlug) addToSet.songsCompleted = payload.songSlug;
    if (payload.activityKey) addToSet.completedActivities = payload.activityKey;

    const updateDoc: Record<string, unknown> = {
      $inc: { stars: payload.starsEarned },
      $push: { recentHistory: { $each: [record], $position: 0, $slice: 50 } },
    };
    if (Object.keys(addToSet).length > 0) {
      updateDoc.$addToSet = addToSet;
    }

    const progress = await LearningProgress.findOneAndUpdate(
      { parentId: req.auth!.parentId, childId: child._id },
      updateDoc,
      { new: true, upsert: true }
    );

    child.stars = progress.stars;
    await child.save();

    res.json({ success: true, data: { progress: serializeProgress(progress) } });
  } catch (err) {
    console.error('[progress/activity] error:', err);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Unable to record activity.' } });
  }
});
