# SubTrack 💳

> Smart Subscription Management Platform — NestJS + Next.js + PostgreSQL + Prisma + BullMQ

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL 16
- Redis 7

### Quick Start (with Docker)

```bash
# Start PostgreSQL and Redis
docker-compose up -d

# Install all dependencies
pnpm install

# Set up environment variables
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env with your values

# Run database migrations
cd apps/api && npx prisma migrate dev

# Start development servers
pnpm dev
```

### Start Individual Services

```bash
# API only (port 4000)
pnpm dev:api

# Web only (port 3000)
pnpm dev:web
```

## Project Structure

```
subtrack/
├── apps/
│   ├── api/          # NestJS backend API
│   └── web/          # Next.js frontend
├── packages/
│   ├── types/        # Shared TypeScript types
│   └── config/       # Shared config (ESLint, Prettier)
├── .planning/        # GSD project planning artifacts
└── docker-compose.yml
```

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Zustand, TanStack Query |
| Backend | NestJS, TypeScript, Prisma ORM |
| Database | PostgreSQL 16 |
| Queue | Redis + BullMQ |
| Email | Resend |
| Auth | JWT + Google OAuth |

## Documentation

See `all info/` directory for full PRD, system design, API docs, and DB schema.
