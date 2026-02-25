# MetaBox.mu - Agentic Dark

A Next.js 16 dark-mode landing page with a streaming Business Process Automator.

## Tech

- Next.js 16 (App Router)
- Tailwind CSS
- Framer Motion
- Vercel AI SDK (`streamText`) with OpenAI provider

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Agentic Workflow API

`POST /api/agentic-workflow`

Body:

```json
{
  "workflow": "Describe your manual process"
}
```

The endpoint streams lines in this format:

```text
STEP::Title::Detail
```

When `OPENAI_API_KEY` is missing, it streams deterministic fallback steps so the UI still works.

## Deploy to Vercel (Production)

```bash
npm install
npx vercel --prod
```

Set environment variables in Vercel Project Settings:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` (optional, default `gpt-4.1-mini`)
