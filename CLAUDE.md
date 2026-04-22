# Healthy — Diet & Habit Coach

Mobile-first web app for tracking meals, habits, and getting AI-powered coaching.

## Stack

- **Framework**: Next.js 16 (App Router) + TypeScript strict mode
- **Styling**: Tailwind CSS v4 + shadcn/ui (components in `components/ui/`)
- **Database**: PostgreSQL via Prisma 5
- **Auth**: NextAuth.js v5 (JWT, credentials provider)
- **Server state**: TanStack React Query v5
- **Client state**: Zustand v5
- **Validation**: Zod v4 (shared between client and server)
- **Charts**: Recharts
- **PDF export**: @react-pdf/renderer
- **Push notifications**: web-push
- **AI**: Anthropic Claude API (via `lib/claude.ts`)
- **Package manager**: pnpm

## Folder Structure

```
app/
  (auth)/          # Login and register pages (unauthenticated)
  (dashboard)/     # All authenticated app routes
    page.tsx       # Dashboard overview
    meals/         # Meal logging
    habits/        # Habit tracking
    coach/         # AI coach chat
    analytics/     # Charts & pattern insights
    profile/       # User profile & settings

components/
  ui/              # shadcn/ui components (auto-generated, do not edit)
  features/        # Feature-specific components
    meals/
    habits/
    coach/
    charts/
    profile/

lib/
  prisma.ts        # PrismaClient singleton
  claude.ts        # Anthropic API wrapper
  pdf.ts           # PDF export helper
  auth.ts          # NextAuth config

prisma/
  schema.prisma    # Database schema
```

## Key Conventions

- **TypeScript strict**: no `any`, no implicit types. Use `unknown` + type guards at boundaries.
- **Validation**: always use Zod schemas. Share them between API routes and client forms.
- **Server state**: use React Query for all data fetching. No raw `fetch` in components.
- **Mobile-first**: all Tailwind classes must start from the smallest breakpoint.
- **API routes**: use Next.js Route Handlers (`app/api/.../route.ts`). See `.claude/rules/api.md`.
- **Naming**: PascalCase for components, camelCase for functions/variables, SCREAMING_SNAKE for constants.
- **Imports**: always use `@/` alias for internal imports.

## Claude AI Integration

`lib/claude.ts` wraps the Anthropic SDK. Used for:
- AI coach chat (streaming)
- Meal description → nutrition analysis
- Pattern detection & habit suggestions

The `ANTHROPIC_API_KEY` env var must be set.

## Database

Run migrations: `pnpm prisma migrate dev`
Generate client: `pnpm prisma generate`
Open Studio: `pnpm prisma studio`
