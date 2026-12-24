import type { Request, Response, NextFunction } from 'express';
import jwt, { type SignOptions } from 'jsonwebtoken';
import mongoose from 'mongoose';
import { env } from '../config/env';

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: 'parent' | 'admin';
  tokenVersion: number;
  type: 'access' | 'refresh';
}

export interface AuthenticatedRequest extends Request {
  auth?: {
    parentId: string;
    email: string;
    role: 'parent' | 'admin';
    tokenVersion: number;
  };
}

export const ACCESS_COOKIE_NAME = 'kw_access_token';
export const REFRESH_COOKIE_NAME = 'kw_refresh_token';

export function signAccessToken(payload: Omit<AuthTokenPayload, 'type'>): string {
  return jwt.sign({ ...payload, type: 'access' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  });
}

export function signRefreshToken(payload: Omit<AuthTokenPayload, 'type'>): string {
  return jwt.sign({ ...payload, type: 'refresh' }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions['expiresIn'],
  });
}

export function verifyAccessToken(token: string): AuthTokenPayload | null {
  try {
    const decoded = jwt.verify(token, env.jwtSecret) as AuthTokenPayload;
    if (!decoded || decoded.type !== 'access' || !decoded.sub) return null;
    return decoded;
  } catch {
    return null;
  }
}

export function verifyRefreshToken(token: string): AuthTokenPayload | null {
  try {
    const decoded = jwt.verify(token, env.jwtRefreshSecret) as AuthTokenPayload;
    if (!decoded || decoded.type !== 'refresh' || !decoded.sub) return null;
    return decoded;
  } catch {
    return null;
  }
}

function extractAccessToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookieToken = req.cookies?.[ACCESS_COOKIE_NAME];
  if (typeof cookieToken === 'string' && cookieToken.trim()) {
    return cookieToken.trim();
  }
  return null;
}

export function requireDb(_req: Request, res: Response, next: NextFunction): void {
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

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = extractAccessToken(req);
  if (!token) {
    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Please log in to continue.',
      },
    });
    return;
  }
  const payload = verifyAccessToken(token);
  if (!payload) {
    res.status(401).json({
      success: false,
      error: {
        code: 'INVALID_TOKEN',
        message: 'Your session has expired. Please log in again.',
      },
    });
    return;
  }
  req.auth = {
    parentId: payload.sub,
    email: payload.email,
    role: payload.role,
    tokenVersion: payload.tokenVersion,
  };
  next();
}

export function optionalAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
  const token = extractAccessToken(req);
  if (token) {
    const payload = verifyAccessToken(token);
    if (payload) {
      req.auth = {
        parentId: payload.sub,
        email: payload.email,
        role: payload.role,
        tokenVersion: payload.tokenVersion,
      };
    }
  }
  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.auth) {
    res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required.' },
    });
    return;
  }
  if (req.auth.role !== 'admin') {
    res.status(403).json({
      success: false,
      error: { code: 'FORBIDDEN', message: 'Admin privileges required.' },
    });
    return;
  }
  next();
}
