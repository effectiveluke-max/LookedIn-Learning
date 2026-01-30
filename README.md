# LookedIn

A self-awareness app that uses Socratic question chains to help you uncover inner intention and take action in the world — with rapid feedback loops for accelerated personal growth.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up your environment
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# 3. Set up the database
npx prisma generate
npx prisma db push

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start reflecting.

## Project Structure

```
src/
├── app/                    # Next.js pages and API routes
│   ├── api/chat/           # Chat API endpoint (connects to Socratic engine)
│   ├── journal/            # Past conversations and intentions
│   ├── insights/           # Patterns from your reflections
│   ├── layout.tsx          # App shell (nav, styling)
│   └── page.tsx            # Home — the chat interface
├── components/
│   ├── chat/               # Chat UI components
│   ├── journal/            # Journal UI components (to build)
│   └── ui/                 # Shared UI primitives (to build)
├── lib/
│   ├── db.ts               # Database client
│   └── socratic-engine.ts  # The AI questioning engine (core logic)
├── mcp-server/             # MCP server skeleton
│   └── index.ts            # Tool definitions for AI assistant integration
├── hooks/                  # React hooks (to build)
└── types/
    └── chat.ts             # TypeScript type definitions
prisma/
├── schema.prisma           # Database schema
└── seed.ts                 # Sample data for development
```

## Available Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run lint` | Check code quality |
| `npm run format` | Auto-format all files |
| `npm run typecheck` | Check TypeScript types |
| `npm run check` | Run all checks (types + lint + format) |
| `npm run db:studio` | Open Prisma Studio (visual database browser) |
| `npm run db:push` | Push schema changes to database |
| `npm run db:seed` | Load sample data |
| `npm run mcp:dev` | Run the MCP server in development |
| `npm test` | Run tests |

## Tech Stack

| Layer | Tool | Why |
|-------|------|-----|
| Framework | Next.js 15 | Full-stack React — pages, API, and server in one |
| Language | TypeScript | Catches errors before they happen |
| Styling | Tailwind CSS 4 | Fast styling without deep CSS knowledge |
| Database | SQLite + Prisma | Zero-config to start, upgrade to PostgreSQL later |
| AI | Anthropic Claude | Powers the Socratic questioning engine |
| Testing | Vitest | Fast, modern test runner |

## Architecture Decisions

**Why Next.js?** One framework handles both the frontend UI and the backend API. Less to configure, less to deploy. When you're ready to scale, it works with Vercel, Docker, or any Node.js host.

**Why SQLite to start?** Zero setup. The database is just a file. When you need multi-user or production deployment, change one line in `prisma/schema.prisma` to switch to PostgreSQL.

**Why a separate Socratic engine?** The `src/lib/socratic-engine.ts` file isolates the AI logic from the web framework. This means you can reuse it in the MCP server, a CLI tool, or any future interface without rewriting it.

## Learning Path

This repo is also a learning journey. Use GitHub Issues with the `[Learn]` template to track what you're exploring. Recommended order:

1. **Run the app** — `npm run dev`, open it, send a message
2. **Read the Socratic engine** — `src/lib/socratic-engine.ts` is the core
3. **Modify the system prompt** — change how LookedIn asks questions
4. **Explore the database** — `npm run db:studio` to see your data visually
5. **Build a feature** — pick an issue and work through it with Claude Code
