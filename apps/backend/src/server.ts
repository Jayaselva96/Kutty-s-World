import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import { authRouter } from './routes/auth';
import { parentRouter } from './routes/parent';
import { cmsRouter } from './routes/cms';
import { DEFAULT_VOICE_PROFILES, CONTENT_CATEGORIES } from '@kutty-world/shared-content';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server requests (Next.js proxy / curl) with no Origin header
      if (!origin) return callback(null, true);
      if (env.corsOrigins.includes(origin) || env.corsOrigins.includes('*')) {
        return callback(null, true);
      }
      // Allow Vercel preview deployments for this project if present
      if (/^https:\/\/kutty-s-world.*\.vercel\.app$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/v1/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'kutty-world-backend',
      dbConnected: mongoose.connection.readyState === 1,
      timestamp: new Date().toISOString(),
    },
  });
});

// Metadata endpoints
app.get('/api/v1/meta/categories', (_req, res) => {
  res.json({ success: true, data: CONTENT_CATEGORIES });
});

app.get('/api/v1/meta/voices', (_req, res) => {
  res.json({ success: true, data: DEFAULT_VOICE_PROFILES });
});

// Auth, multi-user parent, children & progress endpoints
app.use('/api/v1', authRouter);
app.use('/api/v1', parentRouter);

// Phase 3 CMS CRUD endpoints (MongoDB-backed)
app.use('/api/v1', cmsRouter);

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err.message === 'Origin not allowed by CORS') {
    res.status(403).json({
      success: false,
      error: { code: 'CORS_FORBIDDEN', message: err.message },
    });
    return;
  }
  console.error('[kutty-world-backend] Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' },
  });
});

async function bootstrap() {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`[kutty-world-backend] Listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[kutty-world-backend] Failed to start:', err);
  process.exit(1);
});
