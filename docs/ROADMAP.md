# Roadmap & status

## Done in this prototype
- [x] Monorepo with shared tokens, types, geography and demo data
- [x] Design system and a live reference page
- [x] Public website: all modules, SEO metadata, sitemap, robots, JSON-LD
- [x] Auth UI, onboarding, role selection, under-18 safeguards in the UI
- [x] Dashboards for all 11 roles, role switching and multi-role accounts
- [x] Founder multi-business create, edit and team management
- [x] Networking: connect, accept, reject, cancel, remove, follow and collaboration requests
- [x] Campus: club application (multi-step, school safeguards), members, committee, Startup Market, reports
- [x] Events: registration, waitlist, cancellation, demo ticket, attendance and certificates
- [x] Awards: nomination, status tracker, admin review, jury assignment, locked scores
- [x] Admin: verification, users and roles, moderation, CMS, CSV reports, audit log, settings
- [x] Expo mobile app with 17+ screens and bottom tabs
- [x] Target Prisma schema (validated with the Prisma 7 WASM validator)
- [x] E2E smoke tests (84 routes) and interaction tests (20 flows)

## Next (Phase 2: real backend)
1. Wire up Postgres and Prisma, then seed from `packages/shared`.
2. Auth.js: credentials, email verification, password reset and sessions.
3. Server-side permission checks; remove client-only gates.
4. Route Handlers for each store action, with Zod validation and rate limiting.
5. R2 uploads with MIME and size validation for verification docs, logos and photos.
6. Resend email: verification, reset, event confirmations and digests.
7. Full upazila dataset with Division → District → Upazila dropdowns.
8. Full Bangla translation of body copy; move CMS content to bilingual fields.
9. Mobile: API client, secure token storage, push notifications, business creation form, device QA.
10. Licensed photography and real organisational content (leadership, partners, legal registration).
11. Docker and Nginx configs, CI (typecheck, build, Playwright), backups and monitoring.
