# SubTrack 💳

> Smart Subscription Management Platform built with modern fintech architecture.

SubTrack is a fintech-focused subscription management application that helps users track recurring subscriptions, manage spending, receive renewal reminders, and gain financial insights.

The project is designed to demonstrate:

* full-stack engineering
* fintech architecture
* scalable backend systems
* analytics
* product thinking
* modern SaaS infrastructure

---

# ✨ Features

## Core Features

* User Authentication (JWT + OAuth)
* Subscription Tracking
* Renewal Reminders
* Spending Analytics
* Dashboard Overview
* Notification System
* Category Management
* Search & Filtering

---

## Advanced Features

* AI Financial Insights
* Smart Spending Analysis
* Recurring Payment Detection
* Shared Subscription Plans
* Price Increase Alerts
* Financial Health Score

---

# 🏗 Tech Stack

## Frontend

* Next.js
* TypeScript
* Tailwind CSS
* Zustand
* React Query

---

## Backend

* NestJS
* Node.js
* TypeScript

---

## Database

* PostgreSQL
* Prisma ORM

---

## Queue & Caching

* Redis
* BullMQ

---

## Authentication

* JWT
* Google OAuth
* bcrypt

---

## Notifications

* Resend
* Twilio

---

## Analytics

* PostHog
* Recharts

---

## DevOps

* Docker
* GitHub Actions
* Vercel
* Railway / AWS

---

# 📁 Project Structure

```txt id="fpkpcd"
subtrack/
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│   ├── ui/
│   ├── config/
│   └── types/
│
├── docs/
│   ├── PRD.md
│   ├── SYSTEM_DESIGN.md
│   ├── API_DOCS.md
│   ├── DATABASE_SCHEMA.md
│   └── UX_DOCUMENT.md
│
└── infrastructure/
```

---

# ⚙️ System Architecture

```txt id="mjlwm1"
Frontend (Next.js)
        ↓
API Gateway (NestJS)
        ↓
Core Services
 ├── Auth
 ├── Subscriptions
 ├── Analytics
 ├── Notifications
        ↓
PostgreSQL + Redis
        ↓
Background Workers
        ↓
Email/SMS Providers
```

---

# 🚀 Getting Started

# 1. Clone Repository

```bash id="jlwm2"
git clone https://github.com/yourusername/subtrack.git
```

---

# 2. Install Dependencies

```bash id="jlwm3"
pnpm install
```

---

# 3. Setup Environment Variables

Create `.env` file:

```env id="jlwm4"
DATABASE_URL=

JWT_SECRET=

REDIS_URL=

GOOGLE_CLIENT_ID=

GOOGLE_CLIENT_SECRET=

RESEND_API_KEY=

TWILIO_ACCOUNT_SID=

TWILIO_AUTH_TOKEN=
```

---

# 4. Run Database Migrations

```bash id="jlwm5"
pnpm prisma migrate dev
```

---

# 5. Start Development Server

## Frontend

```bash id="jlwm6"
pnpm dev:web
```

## Backend

```bash id="jlwm7"
pnpm dev:api
```

---

# 🗄 Database Schema

Core entities:

* Users
* Subscriptions
* Notifications
* Sessions
* AnalyticsSnapshots
* PaymentMethods

---

# 🔐 Authentication Flow

```txt id="jlwm8"
User Login
    ↓
JWT Issued
    ↓
Refresh Token Stored
    ↓
Protected API Access
```

---

# 📊 Analytics Features

* Monthly Spending
* Yearly Projection
* Category Breakdown
* Upcoming Renewals
* Spending Trends

---

# 🔔 Notification System

SubTrack supports:

* Email Reminders
* SMS Alerts
* Push Notifications
* In-App Notifications

Notification jobs are processed asynchronously using:

* Redis
* BullMQ

---

# 📈 Future Roadmap

## V1

* Subscription tracking
* Dashboard
* Notifications

---

## V2

* AI financial insights
* Automated detection
* Shared plans

---

## V3

* Bank integrations
* Mobile apps
* Real-time analytics

---

## V4

* Fintech-grade infrastructure
* AI financial assistant
* SaaS business management

---

# 🧪 Testing

## Frontend

* React Testing Library
* Vitest

## Backend

* Jest
* Supertest

---

# 🐳 Docker Support

Run services using Docker:

```bash id="jlwm9"
docker-compose up
```

---

# 📚 Documentation

Project documentation available inside `/docs`:

```txt id="jlwm0"
PRD.md
SYSTEM_DESIGN.md
API_DOCS.md
DATABASE_SCHEMA.md
UX_DOCUMENT.md
```

---

# 🎯 Engineering Goals

This project focuses on:

* scalable architecture
* fintech backend design
* clean code
* modular systems
* product-focused engineering
* production-readiness

---

# 🔒 Security

Implemented security features:

* JWT Authentication
* Refresh Token Rotation
* Password Hashing
* Rate Limiting
* DTO Validation
* Helmet Middleware
* CORS Protection

---

# 🌍 Deployment

## Frontend

* Vercel

## Backend

* Railway / AWS ECS

## Database

* Supabase PostgreSQL / AWS RDS

## Cache

* Redis Cloud

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

Steps:

1. Fork repository
2. Create feature branch
3. Commit changes
4. Open pull request

---

# 📄 License

MIT License

---

# 👨‍💻 Author

Built by Abhi

---

# 💡 Vision

SubTrack aims to become a smart financial assistant that helps users actively understand, manage, and optimize recurring financial commitments through intelligent subscription management.
