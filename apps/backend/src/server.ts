import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import { DEFAULT_VOICE_PROFILES, CONTENT_CATEGORIES } from '@kutty-world/shared-content';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/v1/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'kutty-world-backend',
      timestamp: new Date().toISOString(),
    },
  });
});

// Metadata endpoints (Phase 1 baseline; DB-driven CMS arrives in Phase 3)
app.get('/api/v1/meta/categories', (_req, res) => {
  res.json({ success: true, data: CONTENT_CATEGORIES });
});

app.get('/api/v1/meta/voices', (_req, res) => {
  res.json({ success: true, data: DEFAULT_VOICE_PROFILES });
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
