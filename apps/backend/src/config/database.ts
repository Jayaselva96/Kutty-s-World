import mongoose from 'mongoose';
import { env } from '../config/env';

export async function connectDatabase(): Promise<void> {
  if (!env.mongodbUri) {
    console.warn('[db] MONGODB_URI is not configured; skipping database connection.');
    return;
  }

  try {
    await mongoose.connect(env.mongodbUri);
    console.log('[db] Connected to MongoDB');
  } catch (error) {
    console.error('[db] MongoDB connection failed:', error);
    // In production, fail fast so orchestrators can restart the service.
    if (env.nodeEnv === 'production') {
      process.exit(1);
    }
  }
}
