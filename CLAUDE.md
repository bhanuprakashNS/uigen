# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev          # Start dev server with Turbopack
npm run build        # Production build
npm start            # Start production server
npm run lint         # Run ESLint

# Database
npm run setup        # Install deps + generate Prisma client + run migrations
npm run db:reset     # Reset database (destructive)
npx prisma generate  # Regenerate Prisma client after schema changes
npx prisma migrate dev  # Create and apply new migration

# Testing
npm run test         # Run all tests (Vitest)
npx vitest run src/lib/__tests__/file-system.test.ts  # Run a single test file
```

## Architecture

UIGen is an AI-powered React component generator. Users describe components in chat; Claude generates them with live preview via a virtual file system (no disk I/O).

### Data Flow

1. User sends message in `ChatInterface` → `POST /api/chat`
2. API route streams Claude responses with two tools: `str_replace_editor` (file edits) and `file_manager` (file CRUD)
3. Tools mutate the in-memory `FileSystem` (see `src/lib/file-system.ts`)
4. `FileSystemProvider` (`src/lib/contexts/`) broadcasts changes via React context
5. `PreviewFrame` picks up changes → Babel transforms JSX → live preview renders
6. Authenticated users: project (files + messages as JSON) persisted to SQLite via Prisma

### Key Files

- **`src/app/api/chat/route.ts`** — Chat endpoint; wires AI tools to the virtual file system
- **`src/lib/file-system.ts`** — In-memory virtual FS; serializable to JSON for DB storage
- **`src/lib/provider.ts`** — Language model setup; uses Claude Haiku 4.5 or a mock provider when `ANTHROPIC_API_KEY` is absent
- **`src/lib/auth.ts`** — JWT session management (7-day, httpOnly cookies)
- **`src/app/main-content.tsx`** — Root UI: resizable panels (chat left, preview/code right)
- **`src/middleware.ts`** — Protects `/api/projects` and `/api/filesystem` routes

### State Management

- Two React contexts (both in `src/lib/contexts/`):
  - `FileSystemProvider` — owns the virtual file system instance, exposes files to editor and preview
  - `ChatProvider` — wraps Vercel AI SDK's `useChat` hook
- Server state persisted via Next.js Server Actions in `src/actions/`

### Auth

JWT-based. `signUp`/`signIn`/`signOut` server actions in `src/actions/index.ts`. Passwords hashed with bcrypt (10 rounds). `JWT_SECRET` defaults to `"development-secret-key"` if unset.

### Database

SQLite via Prisma. Two models: `User` (email + password) and `Project` (name, userId, `messages` JSON string, `data` JSON string). After any `schema.prisma` change, run `npx prisma generate && npx prisma migrate dev`.

### Environment Variables

| Variable | Required | Notes |
|---|---|---|
| `ANTHROPIC_API_KEY` | No | Falls back to mock provider if absent |
| `JWT_SECRET` | No | Defaults to `"development-secret-key"` |

### Testing

Vitest + jsdom + Testing Library. Tests live in `__tests__/` directories co-located with source. No special setup required beyond `npm install`.

### Path Aliases

`@/*` maps to `src/*` (configured in `tsconfig.json` and `components.json`).

### UI Components

Shadcn/ui (new-york style) with Radix UI primitives. Add new components via `npx shadcn@latest add <component>`. Monaco Editor for code editing; Babel standalone for JSX transformation in the preview iframe.
