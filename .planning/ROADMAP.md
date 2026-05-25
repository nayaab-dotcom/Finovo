# Roadmap: SubTrack v1.0

**Created:** 2026-05-24
**Milestone:** v1.0 — MVP Launch
**Total Phases:** 7
**Total Requirements:** 37

---

## Phase Overview

| # | Phase | Goal | Requirements | Plans | Status |
|-------|-------|------|-------------|-------|--------|
| 1 | Project Foundation & Auth Backend | Set up monorepo, NestJS API, PostgreSQL schema, and full auth system | AUTH-01–06 | 3 | 🟡 In Progress |
| 2 | Subscription Management API | Full CRUD for subscriptions with status management | SUB-01–07 | 2 | 🟡 In Progress |
| 3 | Frontend Foundation & Dashboard | Next.js app, auth flow UI, and financial dashboard | DASH-01–06 | 3 | ✅ Completed |
| 4 | Notification System | BullMQ queues, renewal reminder jobs, in-app notification center | NOTF-01–06 | 2 | ⬜ Pending |
| 5 | Search, Filtering & Analytics | Subscription filtering/search and analytics charts | SRCH-01–05, ANLY-01–04 | 2 | ⬜ Pending |
| 6 | User Settings & Polish | Profile settings, preferences, dark mode, empty states, error handling | SETT-01–05 | 2 | ⬜ Pending |
| 7 | Deployment & Production Hardening | CI/CD pipelines, Vercel + Railway deploy, monitoring, rate limiting | (cross-cutting) | 2 | ⬜ Pending |

---

## Phase Details

### Phase 1: Project Foundation & Auth Backend

**Goal:** Bootstrap the full monorepo with NestJS API, PostgreSQL database via Prisma, and a production-grade authentication system including JWT refresh token rotation and Google OAuth.

**Requirements:** AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-06

**Success Criteria:**
1. `pnpm dev:api` starts NestJS API on port 4000 with no errors
2. `POST /auth/signup` creates a user and returns JWT + refresh token
3. `POST /auth/login` validates credentials and returns JWT + refresh token
4. `POST /auth/refresh` rotates tokens correctly
5. `POST /auth/logout` invalidates the session
6. Google OAuth callback issues JWT tokens
7. `POST /auth/forgot-password` sends reset email via Resend
8. Prisma migrations run cleanly against PostgreSQL
9. All auth routes have DTO validation and rate limiting

**Tech involved:** NestJS, TypeScript, Prisma, PostgreSQL, JWT, bcrypt, Google OAuth (Passport.js), Resend, class-validator

**UI hint:** no

---

### Phase 2: Subscription Management API

**Goal:** Build the complete subscriptions CRUD API including status transitions (ACTIVE → PAUSED → CANCELED), with proper authorization (users can only access their own subscriptions).

**Requirements:** SUB-01, SUB-02, SUB-03, SUB-04, SUB-05, SUB-06, SUB-07

**Success Criteria:**
1. `POST /subscriptions` creates a subscription with all required fields validated
2. `GET /subscriptions` returns only the authenticated user's subscriptions
3. `PATCH /subscriptions/:id` updates subscription fields correctly
4. `DELETE /subscriptions/:id` removes subscription and cascades to notifications
5. `PATCH /subscriptions/:id/pause` sets status to PAUSED
6. `PATCH /subscriptions/:id/cancel` sets status to CANCELED
7. `GET /subscriptions/:id` returns full subscription detail including logs
8. Unauthorized access to another user's subscription returns 403
9. Subscription creation triggers a BullMQ reminder job

**Tech involved:** NestJS subscriptions module, Prisma, BullMQ job scheduling

**UI hint:** no

---

### Phase 3: Frontend Foundation & Dashboard ✅ COMPLETED

**Goal:** Build the Next.js frontend application with authentication UI (login/signup/onboarding), protected routing, and the financial dashboard with all summary cards and spending charts.

**Requirements:** DASH-01, DASH-02, DASH-03, DASH-04, DASH-05, DASH-06

**Success Criteria — All Met:**
1. ✅ `pnpm dev:web` starts Next.js on port 3000 with no errors
2. ✅ Unauthenticated users are redirected to /login (Edge middleware)
3. ✅ Login and signup forms work end-to-end with the API
4. ✅ Google OAuth login button completes the OAuth flow with callback handler
5. ✅ Dashboard shows: monthly spend, yearly projection, active subscriptions count
6. ✅ Upcoming renewals section shows all renewals within 30 days as cards
7. ✅ Category breakdown pie chart renders correctly from API data (Recharts)
8. ✅ Monthly spending trend line chart renders correctly (Recharts)
9. ✅ Skeleton loaders display during all API fetch states
10. ✅ Mobile bottom nav and desktop sidebar nav are both functional

**Files built:** 21 files across app/, components/, store/, lib/, middleware.ts

**Tech involved:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Zustand, TanStack Query, Recharts, Axios

---

### Phase 4: Notification System

**Goal:** Implement the full async notification pipeline using Redis + BullMQ, with cron-based renewal reminder scheduling, email delivery via Resend, and the in-app notification center UI.

**Requirements:** NOTF-01, NOTF-02, NOTF-03, NOTF-04, NOTF-05, NOTF-06

**Success Criteria:**
1. BullMQ worker processes renewal jobs from Redis queue
2. Renewal reminder emails fire at 7 days, 3 days, and same-day before billing date
3. Emails are delivered via Resend with proper subscription details
4. In-app notification bell shows unread count badge
5. Notification center lists all notifications in reverse chronological order
6. `PATCH /notifications/:id/read` marks notification as read
7. `PATCH /notifications/preferences` saves user notification settings
8. Queue failures are retried with exponential backoff (max 3 retries)
9. Duplicate reminders are prevented via idempotency checks

**Tech involved:** BullMQ, Redis, Resend, NestJS jobs module, Next.js notification UI

**UI hint:** yes

---

### Phase 5: Search, Filtering & Analytics

**Goal:** Add subscription search and multi-filter functionality, and build the full analytics page with monthly trends, category breakdown, yearly projection, and subscription growth charts.

**Requirements:** SRCH-01, SRCH-02, SRCH-03, SRCH-04, SRCH-05, ANLY-01, ANLY-02, ANLY-03, ANLY-04

**Success Criteria:**
1. Search by name/category updates subscription list in real-time (debounced 300ms)
2. Filter by category updates list without page reload
3. Filter by billing cycle (MONTHLY/YEARLY/WEEKLY/QUARTERLY) works correctly
4. Filter by status (ACTIVE/PAUSED/CANCELED) works correctly
5. Filter by price range (min/max) works correctly
6. Analytics page monthly trend line chart renders 12 months of data
7. Category breakdown pie chart shows correct percentage distribution
8. Yearly projection card shows accurate annualized total
9. Subscription growth chart shows additions over time
10. `GET /analytics/dashboard`, `/monthly-spending`, `/category-breakdown` all return correctly

**Tech involved:** NestJS analytics module, Prisma aggregations, Recharts, TanStack Query

**UI hint:** yes

---

### Phase 6: User Settings & Polish

**Goal:** Build the user settings pages (profile, notifications, appearance, currency/locale), implement dark mode, and add all empty states, error boundaries, and loading states throughout the app.

**Requirements:** SETT-01, SETT-02, SETT-03, SETT-04, SETT-05

**Success Criteria:**
1. User can update display name and email from settings page
2. User can change password (requires current password confirmation)
3. Currency dropdown shows INR/USD/EUR and persists across sessions
4. Timezone selector persists and affects date display throughout app
5. Dark/light mode toggle persists via localStorage and Zustand
6. Empty state shown when user has no subscriptions with CTA to add first
7. All API errors show user-friendly toast messages (no raw error codes)
8. Form validation shows inline errors before API submission
9. Settings changes show success/failure toast notifications

**Tech involved:** Next.js settings pages, Zustand theme store, Tailwind dark mode, NestJS users module

**UI hint:** yes

---

### Phase 7: Deployment & Production Hardening

**Goal:** Set up complete CI/CD pipelines, deploy frontend to Vercel and API to Railway, configure production database on Supabase, add monitoring (Sentry), and verify all production environment variables and security headers.

**Requirements:** (cross-cutting — all previous requirements must work in production)

**Success Criteria:**
1. GitHub Actions CI pipeline runs linting + tests on every PR
2. Frontend auto-deploys to Vercel on push to `main`
3. Backend auto-deploys to Railway on push to `main`
4. Prisma migrations run automatically on Railway deploy
5. Production environment variables are configured correctly in both platforms
6. Sentry captures frontend and backend errors in production
7. Helmet middleware enforces security headers
8. CORS is configured to only allow the Vercel frontend domain
9. Rate limiting (NestJS Throttler) is active on all auth endpoints
10. `/health` endpoint returns 200 in production

**Tech involved:** GitHub Actions, Vercel CLI, Railway CLI, Supabase, Sentry, Docker (optional)

**UI hint:** no

---

## Requirement Coverage

- v1 requirements: 37 total
- Mapped to phases 1–6: 37
- Phase 7 covers cross-cutting production concerns
- Unmapped: 0 ✓

---
*Roadmap created: 2026-05-24*
*Milestone: v1.0 — SubTrack MVP*
