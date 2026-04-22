# API Route Conventions

## File Location

All API routes live in `app/api/` and use the Route Handler pattern:

```
app/api/meals/route.ts         → GET /api/meals, POST /api/meals
app/api/meals/[id]/route.ts    → GET /api/meals/:id, PATCH, DELETE
```

## Handler Structure

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const bodySchema = z.object({ ... });

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  // ... business logic using prisma

  return NextResponse.json(result, { status: 201 });
}
```

## Rules

- Always check `auth()` first in protected routes.
- Always use `safeParse` — never `parse` (throws instead of returning errors).
- Return consistent error shapes: `{ error: string | ZodFlattenedErrors }`.
- Use HTTP status codes correctly: 200, 201, 400, 401, 403, 404, 500.
- Never expose raw Prisma errors or stack traces to the client.
- All database access goes through the `prisma` singleton from `@/lib/prisma`.

## React Query Integration

Client-side data fetching uses React Query hooks. Place hooks in `lib/hooks/`:

```typescript
// lib/hooks/use-meals.ts
export function useMeals() {
  return useQuery({
    queryKey: ['meals'],
    queryFn: () => fetch('/api/meals').then(r => r.json()),
  });
}
```
