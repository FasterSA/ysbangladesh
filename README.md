# Youth Startup Bangladesh (YSB)

**Where Young Ideas Become Ventures.**
An interactive, high-fidelity product prototype for Bangladesh's national youth entrepreneurship development and networking platform. It includes a public website, role-based web dashboards, a national admin panel, an Expo mobile app, and a shared design system.

> **Prototype status.** There is no backend yet. Every person, business, institution, organisation and figure is **fictional demo data**. Actions persist only in the browser (`localStorage`) or on the device (`AsyncStorage`). Pages that involve email, payments, file storage or QR check-in say so on screen.

---

## What's inside

```
youth-startup-bangladesh/
├── apps/
│   ├── web/        Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide · Recharts
│   │   └── single/ Vite build → the whole web app as ONE self-contained HTML file
│   └── mobile/     Expo SDK 58 · Expo Router · React Native 0.88 · TypeScript
├── packages/
│   └── shared/     Design tokens, domain types, Bangladesh geography, demo data, formatters
├── prisma/         Target PostgreSQL schema for the production backend (validated, not yet wired)
├── docs/           Architecture, design system, roles, security, roadmap
└── tests/e2e/      Playwright smoke + interaction tests
```

Both apps import `@ysb/shared`. Colours, types and demo records therefore stay identical on web and mobile.

## Quick start

Requires Node 20+ (tested on Node 22).

```bash
# Web
cd apps/web
npm install
npm run dev            # http://localhost:3000
npm run build          # static export to apps/web/out
npm run lint           # TypeScript check

# Mobile
cd apps/mobile
npm install
npx expo start         # scan with Expo Go, or press i / a / w
npm run typecheck
```

### Single-file build (whole web app in one HTML file)

```bash
cd apps/web
npm run build:single     # → apps/web/single/dist/index.html (~1.9 MB, ~0.8 MB gzipped)
```

This bundles the public site, every dashboard and the admin panel (React 19, TypeScript, Tailwind CSS v4, Lucide, Recharts, plus inlined Inter and Hind Siliguri fonts) into **one self-contained `index.html`**. Open it straight from disk, with no server or internet needed. It reuses the exact same `src/app` pages and components. A small in-memory router (`single/router.tsx`, plus shims for `next/link` and `next/navigation`) replaces Next.js routing, and deep links work as `index.html#/founders/nusrat-jahan`.

### Demo accounts

Use the **Log in** page and pick a demo account. You can also enter an email below with the password `demo1234`.

| Role(s) | Email |
|---|---|
| Founder + Co-founder | nusrat@demo.ysb |
| Student + Campus Ambassador | tanvir@demo.ysb |
| Mentor | farhana@demo.ysb |
| Investor + Mentor | imran@demo.ysb |
| Club Admin + Student + Ambassador | sadia@demo.ysb |
| Faculty Advisor | mizan@demo.ysb |
| District Coordinator (Sylhet) | arif@demo.ysb |
| Divisional Coordinator (Rajshahi) | shamima@demo.ysb |
| National Admin | admin@demo.ysb |

If an account has several roles, switch between them from the sidebar. To clear all demo state, use **Account menu → Reset demo data**.

## Features

**Public website (≈170 static pages):** Home, About (mission, vision, objectives, governance, leadership placeholders), Founder Directory and profiles, Startup Directory and profiles, Mentor Directory and profiles, Campus Network, institution pages and the club application form, Programs, Events and event detail with registration, National Startup Awards and the nomination form, Opportunities, Learning Hub with course progress, Founder Stories, News, Contact, global search (⌘K) with recent searches, policy pages, verification-badge explainer, a live design-system page, sitemap, robots and JSON-LD.

**Directories:** search, dependent Division → District filters, category, stage, institution and founder-type filters, verified-only, sorting, grid/list views, pagination and empty states.

**Auth & onboarding:** login with validation, registration with password strength and age check (under-18 → guardian email and private-by-default), forgot password (delivery not connected), and multi-select role onboarding.

**Dashboards (role-aware sidebar, role switcher):**
- *Founder:* overview, profile editor with privacy controls, **multiple businesses** (create, edit, team), network (requests, sent, following, discover), mentorship, events with a demo ticket, award nominations with a status tracker, opportunities tracker, saved items, notifications, settings and data export.
- *Student:* club, startup-ideas notebook, competitions, learning, certificates.
- *Mentor:* availability, request inbox (accept + schedule, decline), sessions, expertise.
- *Investor:* verified-only deal discovery and intro requests.
- *Club admin / faculty / ambassador:* member approvals, executive committee, Monthly Startup Market (approve, record BDT sales, announce winner), activity reports.
- *District / divisional coordinator:* area overview, campuses, report review.
- *National admin:* platform overview, analytics, users and roles (permission matrix), moderation, verification queue (founder, business, mentor), campus application workflow, events with attendance, awards, jury (locked scores), mentors, CMS with a moderation queue, CSV reports, an append-only audit log and platform settings.

**Mobile (Expo):** Splash, Onboarding, Auth, Role selection, Home feed, Explore, Founder Directory, Startup Directory, Founder Profile, Business Profile, Network, Events and event detail, Awards, Mentorship, Opportunities, Notifications, My Dashboard and Settings. Bottom tabs are Home · Explore · Network · Events · Profile.

**Bilingual:** an EN/বাংলা toggle switches the navigation, hero, CTAs and footer, and sets `<html lang>` so Hind Siliguri applies. BDT is formatted with South-Asian grouping, and Bangla numerals are available.

## Testing

```bash
cd apps/web && npm run build && npx serve out -l 4010   # or: python3 -m http.server 4010 -d out
pip install playwright && python3 -m playwright install chromium
python3 tests/e2e/smoke.py     # every public + role route, fails on console/page errors
python3 tests/e2e/flows.py     # 20 interaction flows (login, filters, connect, create business, register, mentor, nominate, role switch, admin verify, audit, campus approval, Bangla)
```

Last run: 84 routes across 9 personas returned 0 errors, and 20/20 flows passed. Layouts were also checked at 390px, 820px and 1440px.

## Limitations (honest list)

- **No backend.** There is no database, server-side auth or server-enforced permissions yet. Role gates run in the browser only. `prisma/schema.prisma` is the validated target model, and `docs/ROADMAP.md` lists the steps to wire it up.
- **Simulated integrations:** email, password reset, file uploads, payments, QR check-in and push notifications show clear on-screen notices.
- **Photography:** generated "delta-line" covers and initials avatars stand in for licensed Bangladesh photography. Swap them in through the `Cover`, `Avatar` and `Logo` components.
- **Translation coverage:** core navigation, hero and CTAs are translated. Most page body copy is still English only, and the i18n dictionary is ready for more keys.
- **Mobile:** it typechecks, bundles with Metro and renders correctly through `expo export --platform web`. It has not been run on a physical device or simulator in this environment. Business creation on mobile currently points to the web flow.
- **Geography:** all 8 divisions and 64 districts (EN/BN) are included. Upazilas cover a sample only, and the data shape is ready for the full dataset.

See `docs/` for architecture, design system, roles, security checklist and roadmap.
