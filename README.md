# Life Decision Engine

Fast, minimal AI-style decision analysis for real life choices. The app runs entirely on Vercel, uses a built-in simulated reasoning engine, and can save history to Neon PostgreSQL when `DATABASE_URL` is configured.

It does not require OpenAI or any external AI API.

## File Structure

```text
life-decision-engine
+-- prisma
|   +-- migrations/20260430000000_init/migration.sql
|   +-- schema.prisma
+-- scripts
|   +-- migrate-if-db.mjs
+-- src
|   +-- app
|   |   +-- api
|   |   |   +-- analyze/route.ts
|   |   |   +-- decisions/route.ts
|   |   |   +-- decisions/[id]/route.ts
|   |   |   +-- health/route.ts
|   |   +-- decisions/[id]/page.tsx
|   |   +-- history/page.tsx
|   |   +-- result/page.tsx
|   |   +-- error.tsx
|   |   +-- globals.css
|   |   +-- layout.tsx
|   +-- components
|   |   +-- decision-form.tsx
|   |   +-- latest-result.tsx
|   |   +-- result-view.tsx
|   +-- lib
|       +-- ai
|       |   +-- index.ts
|       |   +-- mock.ts
|       +-- db/prisma.ts
|       +-- decisions.ts
|       +-- errors.ts
|       +-- share.ts
|       +-- types.ts
|       +-- validation.ts
+-- docker-compose.yml
+-- vercel.json
+-- package.json
```

## Features

- Decision input with optional brutal honesty mode
- Structured recommendation, pros, cons, risk score, confidence, and Year 1 / 3 / 5 simulation
- Local simulated reasoning engine with category detection:
  - career
  - finance
  - relationship
  - startup
  - education
  - general
- Risk scoring based on keywords such as `loan`, `quit`, `breakup`, `debt`, and `relocate`
- Confidence scoring based on clarity and specificity
- Smooth loading states:
  - Analyzing...
  - Evaluating risk...
  - Simulating future...
- History page when Neon PostgreSQL is configured
- Graceful fallback when the database is missing or unavailable

## Environment Variables

Only one environment variable is needed for history:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
```

If `DATABASE_URL` is not set, the app still analyzes decisions. It simply skips saving history.

Do not commit real database credentials. Add the Neon connection string in Vercel project settings.

## Database Schema

```prisma
model Decision {
  id        String   @id @default(cuid())
  problem   String
  result    Json
  createdAt DateTime @default(now())
}
```

## API

### `POST /api/analyze`

Request:

```json
{
  "problem": "Should I quit my job and start a consulting business?",
  "brutalHonesty": true
}
```

`brutalHonesty` is optional.

Response:

```json
{
  "recommendation": "string",
  "pros": ["string"],
  "cons": ["string"],
  "riskScore": 64,
  "confidence": 78,
  "simulation": {
    "year1": "string",
    "year3": "string",
    "year5": "string"
  }
}
```

Additional endpoints:

- `GET /api/decisions`
- `GET /api/decisions/:id`
- `GET /api/health`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Optional local database:

```bash
docker compose up -d
copy .env.example .env
npm run prisma:deploy
```

Then set `DATABASE_URL` in `.env`.

## Deploy To Vercel

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Deploy with no environment variables if you only want analysis without history.
4. To enable history, create a free Neon database and add `DATABASE_URL` in Vercel:

```text
DATABASE_URL=postgresql://USER:PASSWORD@HOST/neondb?sslmode=require
```

5. Redeploy.

`vercel.json` runs:

```bash
npm run db:deploy && npm run build
```

The migration script skips Prisma migrations if `DATABASE_URL` is missing. If Neon is temporarily unavailable, deployment still continues and the app still works without history.

## Notes

- No OpenAI key is needed.
- No external backend is needed.
- No secrets are hardcoded.
- Database failures never block decision analysis.
- Prisma stores the full structured result in a single JSON column for simplicity.
