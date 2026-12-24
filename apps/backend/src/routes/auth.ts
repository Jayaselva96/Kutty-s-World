import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { Router, type Response } from 'express';
import { z } from 'zod';
import {
  ChildProfile,
  LearningProgress,
  Parent,
  type IChildProfile,
  type ILearningProgress,
  type IParent,
} from '../models';
import {
  REFRESH_COOKIE_NAME,
  optionalAuth,
  requireAuth,
  requireDb,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  type AuthenticatedRequest,
} from '../middleware/auth';
import { env } from '../config/env';

export const authRouter = Router();

const guestProgressSchema = z
  .object({
    stars: z.number().int().min(0).max(5000).optional(),
    completedActivities: z.array(z.string().trim().max(120)).max(200).optional(),
    completedGames: z.array(z.string().trim().max(80)).max(100).optional(),
    storiesRead: z.array(z.string().trim().max(100)).max(200).optional(),
    songsCompleted: z.array(z.string().trim().max(100)).max(200).optional(),
    recentHistory: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(80),
          title: z.string().trim().min(1).max(160),
          category: z.string().trim().min(1).max(80),
          starsEarned: z.number().int().min(0).max(50),
          completedAt: z.string().trim().min(1).max(60),
        })
      )
      .max(50)
      .optional(),
  })
  .optional();

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
    email: z.string().trim().email('Please enter a valid email address').max(160),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128)
      .regex(/[A-Za-z]/, 'Password must contain at least one letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
    acceptedTerms: z.literal(true, {
      errorMap: () => ({ message: 'Please accept the Terms and Conditions' }),
    }),
    childName: z.string().trim().min(1).max(60).optional(),
    childAge: z.number().int().min(1).max(10).optional(),
    guestProgress: guestProgressSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
  password: z.string().min(1, 'Password is required').max(128),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
});

const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(10).max(200),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128)
      .regex(/[A-Za-z]/, 'Password must contain at least one letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export function serializeParent(parent: IParent) {
  return {
    id: parent._id.toString(),
    fullName: parent.fullName,
    email: parent.email,
    role: parent.role,
    activeChildId: parent.activeChildId ? parent.activeChildId.toString() : null,
    createdAt: parent.createdAt,
  };
}

export function serializeChild(child: IChildProfile) {
  return {
    id: child._id.toString(),
    parentId: child.parentId ? child.parentId.toString() : null,
    name: child.name,
    age: child.age,
    ageLevel: child.ageLevel,
    avatar: child.avatar || '😊',
    stars: child.stars ?? 0,
    isPremium: Boolean(child.isPremium),
    voiceMode: child.voiceMode,
    displayLang: child.displayLang,
    createdAt: child.createdAt,
    updatedAt: child.updatedAt,
  };
}

export function serializeProgress(progress: ILearningProgress) {
  return {
    id: progress._id.toString(),
    parentId: progress.parentId.toString(),
    childId: progress.childId.toString(),
    stars: progress.stars ?? 0,
    completedActivities: progress.completedActivities ?? [],
    completedGames: progress.completedGames ?? [],
    storiesRead: progress.storiesRead ?? [],
    songsCompleted: progress.songsCompleted ?? [],
    recentHistory: progress.recentHistory ?? [],
    updatedAt: progress.updatedAt,
  };
}

async function loadSessionBundle(parent: IParent) {
  let children = await ChildProfile.find({ parentId: parent._id }).sort({ createdAt: 1 });
  if (children.length === 0) {
    const defaultChild = await ChildProfile.create({
      parentId: parent._id,
      name: 'Kutty',
      age: 3,
      ageLevel: 1,
      avatar: '😊',
      stars: 0,
      voiceMode: 'english_female',
      displayLang: 'both',
      isPremium: false,
    });
    children = [defaultChild];
  }

  let activeChild = children.find(
    (c) => parent.activeChildId && c._id.toString() === parent.activeChildId.toString()
  );
  if (!activeChild) {
    activeChild = children[0];
    parent.activeChildId = activeChild._id;
    await parent.save();
  }

  let progress = await LearningProgress.findOne({
    parentId: parent._id,
    childId: activeChild._id,
  });
  if (!progress) {
    progress = await LearningProgress.create({
      parentId: parent._id,
      childId: activeChild._id,
      stars: activeChild.stars ?? 0,
      completedActivities: [],
      completedGames: [],
      storiesRead: [],
      songsCompleted: [],
      recentHistory: [],
    });
  }

  return {
    parent: serializeParent(parent),
    children: children.map(serializeChild),
    activeChildId: activeChild._id.toString(),
    progress: serializeProgress(progress),
  };
}

function parseBody<T>(schema: z.ZodType<T>, body: unknown, res: Response): T | null {
  const result = schema.safeParse(body);
  if (!result.success) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: result.error.issues[0]?.message ?? 'Please check your input.',
        fields: result.error.issues.reduce<Record<string, string>>((acc, issue) => {
          const key = issue.path.join('.') || 'form';
          if (!acc[key]) acc[key] = issue.message;
          return acc;
        }, {}),
      },
    });
    return null;
  }
  return result.data;
}

authRouter.use(requireDb);

// POST /api/v1/auth/register
authRouter.post('/auth/register', async (req, res) => {
  const payload = parseBody(registerSchema, req.body, res);
  if (!payload) return;

  try {
    const normalizedEmail = payload.email.toLowerCase();
    const existing = await Parent.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      res.status(409).json({
        success: false,
        error: {
          code: 'EMAIL_EXISTS',
          message: 'An account with this email already exists. Please log in instead.',
        },
      });
      return;
    }

    const passwordHash = await bcrypt.hash(payload.password, 12);
    const parent = await Parent.create({
      fullName: payload.fullName,
      email: normalizedEmail,
      passwordHash,
      role: 'parent',
      acceptedTermsAt: new Date(),
      tokenVersion: 0,
    });

    const childAge = payload.childAge ?? 3;
    const ageLevel: 1 | 2 | 3 = childAge <= 2 ? 1 : childAge <= 4 ? 2 : 3;
    const guest = payload.guestProgress;
    const initialStars = guest?.stars ?? 0;

    const firstChild = await ChildProfile.create({
      parentId: parent._id,
      name: payload.childName?.trim() || 'Kutty',
      age: childAge,
      ageLevel,
      avatar: '😊',
      stars: initialStars,
      voiceMode: 'english_female',
      displayLang: 'both',
      isPremium: false,
    });

    parent.activeChildId = firstChild._id;
    await parent.save();

    const progress = await LearningProgress.create({
      parentId: parent._id,
      childId: firstChild._id,
      stars: initialStars,
      completedActivities: guest?.completedActivities ?? [],
      completedGames: guest?.completedGames ?? [],
      storiesRead: guest?.storiesRead ?? [],
      songsCompleted: guest?.songsCompleted ?? [],
      recentHistory: guest?.recentHistory ?? [],
    });

    const tokenClaims = {
      sub: parent._id.toString(),
      email: parent.email,
      role: parent.role,
      tokenVersion: parent.tokenVersion,
    };
    const accessToken = signAccessToken(tokenClaims);
    const refreshToken = signRefreshToken(tokenClaims);

    res.status(201).json({
      success: true,
      data: {
        parent: serializeParent(parent),
        children: [serializeChild(firstChild)],
        activeChildId: firstChild._id.toString(),
        progress: serializeProgress(progress),
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && (err as { code: number }).code === 11000) {
      res.status(409).json({
        success: false,
        error: {
          code: 'EMAIL_EXISTS',
          message: 'An account with this email already exists.',
        },
      });
      return;
    }
    console.error('[auth/register] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to create account right now.' },
    });
  }
});

// POST /api/v1/auth/login
authRouter.post('/auth/login', async (req, res) => {
  const payload = parseBody(loginSchema, req.body, res);
  if (!payload) return;

  try {
    const normalizedEmail = payload.email.toLowerCase();
    const parent = await Parent.findOne({ email: normalizedEmail }).select('+passwordHash');
    if (!parent) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
      return;
    }

    const valid = await bcrypt.compare(payload.password, parent.passwordHash);
    if (!valid) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
      return;
    }

    const bundle = await loadSessionBundle(parent);
    const tokenClaims = {
      sub: parent._id.toString(),
      email: parent.email,
      role: parent.role,
      tokenVersion: parent.tokenVersion,
    };
    const accessToken = signAccessToken(tokenClaims);
    const refreshToken = signRefreshToken(tokenClaims);

    res.json({
      success: true,
      data: {
        ...bundle,
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    console.error('[auth/login] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to log in right now.' },
    });
  }
});

// POST /api/v1/auth/refresh
authRouter.post('/auth/refresh', async (req, res) => {
  const bodyToken = typeof req.body?.refreshToken === 'string' ? req.body.refreshToken.trim() : '';
  const cookieToken =
    typeof req.cookies?.[REFRESH_COOKIE_NAME] === 'string'
      ? req.cookies[REFRESH_COOKIE_NAME].trim()
      : '';
  const rawToken = bodyToken || cookieToken;

  if (!rawToken) {
    res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Refresh token missing.' },
    });
    return;
  }

  const decoded = verifyRefreshToken(rawToken);
  if (!decoded) {
    res.status(401).json({
      success: false,
      error: { code: 'INVALID_TOKEN', message: 'Session expired. Please log in again.' },
    });
    return;
  }

  try {
    const parent = await Parent.findById(decoded.sub);
    if (!parent || parent.tokenVersion !== decoded.tokenVersion) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Session revoked. Please log in again.' },
      });
      return;
    }

    const tokenClaims = {
      sub: parent._id.toString(),
      email: parent.email,
      role: parent.role,
      tokenVersion: parent.tokenVersion,
    };
    const accessToken = signAccessToken(tokenClaims);
    const refreshToken = signRefreshToken(tokenClaims);

    res.json({
      success: true,
      data: {
        accessToken,
        refreshToken,
        parent: serializeParent(parent),
      },
    });
  } catch (err) {
    console.error('[auth/refresh] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to refresh session.' },
    });
  }
});

// POST /api/v1/auth/logout
authRouter.post('/auth/logout', optionalAuth, async (req: AuthenticatedRequest, res) => {
  try {
    if (req.auth?.parentId) {
      await Parent.findByIdAndUpdate(req.auth.parentId, { $inc: { tokenVersion: 1 } });
    } else if (typeof req.body?.refreshToken === 'string') {
      const decoded = verifyRefreshToken(req.body.refreshToken);
      if (decoded?.sub) {
        await Parent.findByIdAndUpdate(decoded.sub, { $inc: { tokenVersion: 1 } });
      }
    }
  } catch {
    // Best-effort revocation; cookies are cleared by proxy
  }
  res.json({ success: true, data: { loggedOut: true } });
});

// GET /api/v1/auth/me
authRouter.get('/auth/me', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const parent = await Parent.findById(req.auth!.parentId);
    if (!parent || parent.tokenVersion !== req.auth!.tokenVersion) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Session expired. Please log in again.' },
      });
      return;
    }
    const bundle = await loadSessionBundle(parent);
    res.json({ success: true, data: bundle });
  } catch (err) {
    console.error('[auth/me] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to load account details.' },
    });
  }
});

// POST /api/v1/auth/forgot-password
authRouter.post('/auth/forgot-password', async (req, res) => {
  const payload = parseBody(forgotPasswordSchema, req.body, res);
  if (!payload) return;

  try {
    const normalizedEmail = payload.email.toLowerCase();
    const parent = await Parent.findOne({ email: normalizedEmail });
    if (parent) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      parent.resetPasswordTokenHash = tokenHash;
      parent.resetPasswordExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await parent.save();

      if (!env.isProduction) {
        console.log(`[auth/forgot-password] Reset token generated for ${normalizedEmail}: ${rawToken}`);
      }
    }

    res.json({
      success: true,
      data: {
        message:
          'If an account exists with that email, a password reset link will be sent once email delivery is configured.',
      },
    });
  } catch (err) {
    console.error('[auth/forgot-password] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to process request right now.' },
    });
  }
});

// POST /api/v1/auth/reset-password
authRouter.post('/auth/reset-password', async (req, res) => {
  const payload = parseBody(resetPasswordSchema, req.body, res);
  if (!payload) return;

  try {
    const tokenHash = crypto.createHash('sha256').update(payload.token).digest('hex');
    const parent = await Parent.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
    }).select('+resetPasswordTokenHash +resetPasswordExpiresAt +passwordHash');

    if (!parent) {
      res.status(400).json({
        success: false,
        error: { code: 'INVALID_RESET_TOKEN', message: 'Reset link is invalid or has expired.' },
      });
      return;
    }

    parent.passwordHash = await bcrypt.hash(payload.password, 12);
    parent.resetPasswordTokenHash = undefined;
    parent.resetPasswordExpiresAt = undefined;
    parent.tokenVersion += 1;
    await parent.save();

    res.json({
      success: true,
      data: { message: 'Password updated successfully. Please log in with your new password.' },
    });
  } catch (err) {
    console.error('[auth/reset-password] error:', err);
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Unable to reset password right now.' },
    });
  }
});
