# Kutty's World (குட்டி உலகம்)

**Little Hearts, Big Discoveries!**
  
Bilingual Tamil and English educational platform for children aged 1–6.

## Monorepo Structure

```text
kutty-world/
  apps/
    web/          # Next.js + React + TypeScript + Tailwind CSS
    mobile/       # React Native + Expo + TypeScript
    backend/      # Node.js + Express + TypeScript + MongoDB
    admin/        # Admin Dashboard (Next.js)
  packages/
    shared-types/   # Shared TypeScript interfaces & domain models
    shared-content/ # Shared constants, voice profile metadata, routes
    api-client/     # Shared typed HTTP client
  assets/
  documentation/
```

## Getting Started

1. Ensure Node.js >= 20 and npm >= 10 are installed.
2. Copy `.env.example` to `.env` and fill in your credentials.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build shared packages:
   ```bash
   npm run build:packages
   ```
5. Start services:
   ```bash
   npm run dev:backend
   npm run dev:web
   npm run dev:mobile
   ```

See [DEVELOPMENT_STATUS.md](./DEVELOPMENT_STATUS.md) for current phase progress and required API keys.
