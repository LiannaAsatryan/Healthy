# Review Diff Template

Use this prompt when reviewing generated or changed code before committing.

---

Please review the following diff for the Healthy app.

**Context:**
[Describe what feature or fix this diff implements]

**Check for:**

1. **TypeScript**: No `any` types, all returns and params typed, strict mode compliance
2. **Zod validation**: All user input validated before use, `safeParse` used (not `parse`)
3. **Auth**: Protected routes check `auth()` session before accessing data
4. **Prisma**: Uses `@/lib/prisma` singleton, no raw SQL injection risk
5. **Mobile-first**: Tailwind classes start from base (mobile), not `md:` first
6. **React Query**: Data fetching goes through hooks, not raw `fetch` in components
7. **Error handling**: API errors return `{ error: string }`, no stack traces leaked
8. **Imports**: Uses `@/` alias, no relative `../` imports
9. **Security**: No secrets in client code, no XSS vectors, no unvalidated redirects
10. **Conventions**: Naming, file structure, and component size consistent with `general.md`

**Diff:**
```
[paste diff here]
```

Flag any issues as: 🔴 blocking / 🟡 warning / 🟢 suggestion
