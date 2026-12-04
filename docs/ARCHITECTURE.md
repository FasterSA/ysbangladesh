# Architecture

## Today: prototype
```
packages/shared  ──►  apps/web (Next.js static export)  ──►  localStorage demo store
                 └─►  apps/mobile (Expo Router)          ──►  AsyncStorage demo store
```
- **`packages/shared`** is the single source of truth. It holds design tokens, domain types, the Bangladesh geography dataset (8 divisions, 64 districts, EN/BN), demo data and formatters (BDT, dates, Bangla digits). Web resolves it through a tsconfig path plus `transpilePackages`. Mobile resolves it through Metro `extraNodeModules` plus `watchFolders`.
- **Web state** lives in `apps/web/src/lib/store.ts`: a `useSyncExternalStore` store persisted to `localStorage`. Each function in `actions` is the future API integration point. Examples are `actions.createBusiness` → `POST /api/businesses`, `actions.setVerification` → `POST /api/admin/verifications/:id/decision`, and `actions.registerEvent` → `POST /api/events/:id/registrations`.
- **Mobile state** lives in `apps/mobile/src/lib/store.tsx`: React context persisted to AsyncStorage. Its action names match the web store.
- **Routing:** `(public)` route group with header and footer, `(auth)` with a split-screen layout, `/dashboard/*` with a role-aware shell, and `/admin/*` with the admin shell. Static export uses `generateStaticParams`. Businesses created in the demo use `/startups/view?id=` because they don't exist at build time.

## Target: production (modular monolith)
| Layer | Choice |
|---|---|
| Web | Next.js App Router (drop `output: "export"`), Server Components for public pages, Route Handlers for `/api/*` |
| Validation | Zod schemas in `packages/validation`, shared by client forms and route handlers |
| Auth | Auth.js (credentials + email verification), argon2/bcrypt hashing, httpOnly sessions |
| Authorisation | Permission keys (`RolePermission`) checked in a `requirePermission()` helper inside every handler, scoped by district, division or club |
| DB | PostgreSQL + Prisma (`prisma/schema.prisma`, validated); full-text search via `tsvector` indexes |
| Files | Cloudflare R2 (S3 API) with signed URLs; private by default |
| Email | Resend, through a provider interface |
| Mobile | The same `/api/*` with token auth; no separate mobile backend |
| Deploy | Docker + Nginx on a Hostinger VPS; nightly `pg_dump` backups |

## Migration path
1. Add `packages/validation` and move the form rules into Zod.
2. Turn on Prisma: migrate, then seed from `packages/shared/src/data.ts`.
3. Replace store actions with fetchers one module at a time (TanStack Query). The UI components stay the same.
4. Move role gates to the server (middleware plus per-handler permission checks).
