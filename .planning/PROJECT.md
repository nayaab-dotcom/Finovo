# SubTrack

## What This Is

SubTrack is a smart subscription management fintech platform that helps users track all their recurring subscriptions in one place, receive proactive renewal reminders, and gain intelligent financial insights to reduce unnecessary spending. It is built for students, young professionals, and SaaS-heavy users who want visibility and control over their recurring financial commitments.

## Core Value

Users can see exactly what they're paying for every month and never get surprised by an unexpected renewal charge.

## Requirements

### Validated

<!-- None yet — ship to validate -->

(None yet — ship to validate)

### Active

- [ ] User can sign up and log in securely with email/password and Google OAuth
- [ ] User can add, edit, delete, pause, and cancel subscriptions with full metadata
- [ ] User sees a financial dashboard with monthly spend, yearly projection, and upcoming renewals
- [ ] User receives email and push renewal reminder notifications (7d, 3d, same-day)
- [ ] User can filter and search subscriptions by category, billing cycle, price, and status
- [ ] User can view spending analytics (monthly trends, category breakdown, yearly projection)
- [ ] System processes notifications asynchronously via Redis + BullMQ queues
- [ ] User can update profile, notification preferences, currency/timezone, and theme

### Out of Scope

- Bank account integrations / transaction imports — V3 feature, requires banking API partnerships
- AI financial insights (GPT-4) — V2 feature, requires production usage data first
- Family/shared subscription plans — V3, complex multi-user billing logic
- Mobile native apps (iOS/Android) — V3, web-first strategy
- SaaS team/enterprise dashboard — V4, requires separate B2B product focus
- Automated subscription detection from email/SMS — V2, requires OAuth email access

## Context

- Full PRD, system design, API docs, DB schema, UX flows, deployment docs, and tech stack docs already produced and stored in `all info/`
- Tech stack is locked: Next.js + TypeScript + Tailwind + Zustand (frontend), NestJS + Prisma + PostgreSQL (backend), Redis + BullMQ (queues), Resend + Twilio (notifications)
- Deployment target: Vercel (frontend), Railway (backend), Supabase PostgreSQL, Redis Cloud
- Project is greenfield — no existing codebase yet
- INR is the primary currency context but USD supported
- UX philosophy: calming, financially trustworthy, mobile-first, skeleton loaders, optimistic UI

## Constraints

- **Tech Stack**: Next.js + NestJS + PostgreSQL + Prisma + Redis — locked per PRD
- **Auth**: JWT access tokens + refresh token rotation + Google OAuth — defined in security spec
- **API Response**: < 300ms target — performance requirement from PRD
- **Notifications**: Must be async via BullMQ — cannot block API responses
- **Security**: bcrypt hashing, Helmet middleware, rate limiting, DTO validation, CORS — mandatory
- **Currency**: INR primary, multi-currency support required from day one

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| NestJS over Express | Modular architecture, DI, TypeScript-first, enterprise-grade | — Pending |
| Prisma over raw SQL | Type-safe queries, migration runner, schema management | — Pending |
| BullMQ + Redis for notifications | Prevents API blocking, enables retry logic, scales horizontally | — Pending |
| Monolith-first architecture | Avoids premature microservice complexity for solo dev | — Pending |
| Resend for email | Developer-friendly, modern API, better DX than SendGrid | — Pending |
| PostgreSQL over MongoDB | Financial data needs ACID compliance and relational structure | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition:**
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone:**
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-24 after initialization from all info PRD documents*
