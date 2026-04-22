# General Coding Standards

## TypeScript

- Strict mode is enforced. Never use `any` — use `unknown` with type guards at system boundaries.
- All function parameters and return types must be explicitly typed.
- Prefer `type` over `interface` unless declaration merging is needed.
- Use `const` by default. Use `let` only when reassignment is necessary.
- Avoid enums — use `as const` objects instead.

## Naming Conventions

- **Components**: PascalCase (`MealCard`, `HabitRow`)
- **Functions/variables**: camelCase (`logMeal`, `habitList`)
- **Constants**: SCREAMING_SNAKE_CASE (`MAX_CALORIES`)
- **Files**: kebab-case for pages/routes, PascalCase for component files
- **Zod schemas**: suffix with `Schema` (`loginSchema`, `mealSchema`)
- **Types derived from Zod**: suffix with `Input` or `Data` (`LoginInput`, `MealData`)

## Imports

- Always use the `@/` alias. Never use relative `../` imports.
- Group imports: external packages first, then internal `@/` imports.

## Components

- Mobile-first: write base styles for mobile, use `md:` and `lg:` for larger screens.
- All client components that need state must have `'use client'` at the top.
- Keep components small. Extract sub-components when a component exceeds ~100 lines.
- No inline styles. Use Tailwind utility classes only.

## Validation

- Every user input must be validated with a Zod schema before use.
- Define schemas in a colocated `schema.ts` file or in `lib/validations/`.
- Share schemas between API routes and client-side form validation.

## Error Handling

- API routes must return typed error responses with a consistent shape: `{ error: string }`.
- Never swallow errors silently. Log unexpected errors server-side.
- Client-side: use React Query's `error` state or toast notifications via sonner.
