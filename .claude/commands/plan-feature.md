# Plan Feature Template

Use this prompt when starting a new feature in the Healthy app.

---

I want to implement the **[FEATURE NAME]** feature.

**What it does:**
[One paragraph description of the feature and its user value]

**Affected routes / pages:**
- [ ] `app/(dashboard)/[route]/page.tsx`
- [ ] `app/api/[endpoint]/route.ts`

**Data requirements:**
- New Prisma models or fields: [list or "none"]
- New API endpoints: [list with HTTP method and path]

**Components needed:**
- [ ] `components/features/[area]/[ComponentName].tsx`

**State management:**
- React Query keys: [list]
- Zustand store changes: [describe or "none"]

**Validation schemas:**
- Zod schemas needed: [list]

**Questions / unknowns before starting:**
1. [question]

---

Please:
1. Confirm the approach before writing any code
2. List all files that will be created or modified
3. Identify any missing Prisma migrations needed
4. Flag any mobile-first layout considerations
