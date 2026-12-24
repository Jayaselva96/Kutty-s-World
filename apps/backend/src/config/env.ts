import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

const rawJwtSecret = process.env.JWT_SECRET?.trim();
const rawJwtRefreshSecret = process.env.JWT_REFRESH_SECRET?.trim();

if (!rawJwtSecret) {
  console.warn(
    '[env] WARNING: JWT_SECRET is not set. Using a temporary random secret (sessions will reset on server restart). Set JWT_SECRET in your environment!'
  );
}
if (!rawJwtRefreshSecret) {
  console.warn(
    '[env] WARNING: JWT_REFRESH_SECRET is not set. Using a temporary random secret (refresh tokens will reset on server restart). Set JWT_REFRESH_SECRET in your environment!'
  );
}

const defaultOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'https://kutty-s-world.vercel.app',
];

const configuredOrigins = (process.env.CORS_ORIGIN ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
  corsOrigins: configuredOrigins.length > 0 ? configuredOrigins : defaultOrigins,
  mongodbUri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/kutty_world',
  jwtSecret: rawJwtSecret || crypto.randomBytes(48).toString('hex'),
  jwtRefreshSecret: rawJwtRefreshSecret || crypto.randomBytes(48).toString('hex'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
};
