# Healthy — Diet & Habit Coach

A mobile-first web app for tracking meals, building healthy habits, and getting AI-powered coaching through a conversational interface.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) + TypeScript strict |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Database | PostgreSQL + Prisma 5 |
| Auth | NextAuth.js v5 (email/password) |
| Server state | TanStack React Query v5 |
| Client state | Zustand v5 |
| Validation | Zod v4 |
| Charts | Recharts |
| PDF export | @react-pdf/renderer |
| AI | Anthropic Claude API |
| Package manager | pnpm |

## Prerequisites

- Node.js 18+
- pnpm 9+
- PostgreSQL running locally (or a connection string)

## Installation

```bash
# Clone the repo
git clone <repo-url>
cd healthy

# Install dependencies
pnpm install

# Copy env file and fill in your values
cp .env.example .env
```

## Environment Setup

Edit `.env` with your values:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/healthy"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
ANTHROPIC_API_KEY="sk-ant-..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Database Setup

```bash
# Run migrations
pnpm prisma migrate dev

# (Optional) Seed the database
pnpm prisma db seed

# Open Prisma Studio
pnpm prisma studio
```

## Running Locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Code Quality

```bash
# Lint
pnpm lint

# Format
pnpm prettier --write .

# Type check
pnpm tsc --noEmit
```

Commits are linted with commitlint (conventional commits). Husky runs lint-staged on pre-commit.

## Folder Structure

```
app/
  (auth)/          # /login, /register
  (dashboard)/     # / (overview), /meals, /habits, /coach, /analytics, /profile

components/
  ui/              # shadcn/ui components
  features/        # Feature-specific components (meals, habits, coach, charts, profile)

lib/
  prisma.ts        # DB client singleton
  claude.ts        # Anthropic API wrapper
  pdf.ts           # PDF export helpers
  auth.ts          # NextAuth config

prisma/
  schema.prisma    # Database schema
```

## Contributing

1. Branch from `main` with a descriptive name: `feat/meal-logging`
2. Follow conventional commits: `feat:`, `fix:`, `chore:`, etc.
3. Run `pnpm lint` and `pnpm tsc --noEmit` before pushing
4. Open a PR and fill in the template
