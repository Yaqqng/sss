# Eclipse Service Architecture

## Product scope

Eclipse Service is a full SaaS VPN platform with:

- Public marketing website
- User cabinet (`/cabinet`)
- Admin panel (`/admin`)
- REST backend API
- Payment integration (Platega)
- VPN backend integration (Remnawave)

## High-level system design

### Frontend (Next.js)

- Single Next.js app with route groups:
  - Public pages (`/`)
  - User cabinet (`/cabinet/*`)
  - Admin panel (`/admin/*`)
- TailwindCSS dark SaaS UI
- Server components for initial page data
- Client components for interactive actions (payments, sync, copy URL)
- Middleware-based route protection for cabinet/admin

### Backend (NestJS)

- REST API with modular architecture:
  - Auth
  - Users
  - Subscriptions
  - Payments
  - Integrations (Remnawave, Platega)
  - Admin
  - Audit & Logs
- JWT auth with HttpOnly cookies
- Role-based access for admin (`superadmin`, `support`)
- Queue-based async processing for webhooks and retries

### Data and async layer

- PostgreSQL as primary database
- Redis + BullMQ for queue processing:
  - `payment_webhook` queue
  - `integration_retry` queue
  - `subscription_sync` queue
- Idempotent webhook event processing

## Domain boundaries

### Auth domain

- Registration by unique `username`, `email`, and password
- Login by `username` or `email` + password
- Password reset by email token
- Captcha enabled after 3 failed attempts
- Rate limiting on auth endpoints

### Subscription domain

- Subscription states:
  - `active`
  - `expired`
  - `disabled`
  - `pending_payment`
  - `payment_failed`
- User states:
  - `active`
  - `blocked`
- Remnawave is source of truth for:
  - `subscription_url`
  - `expires_at`
  - servers/countries
- Local DB stores a cache and sync timestamps

### Payment domain

- Plans:
  - 1 month - 119 RUB
  - 3 months - 269 RUB
  - 6 months - 599 RUB
  - 12 months - 999 RUB
- Renewal extends from current expiry date if active, otherwise from now
- Platega flow:
  1. API creates payment link
  2. User pays
  3. Webhook received
  4. Queue worker validates and applies renewal
  5. Subscription sync with Remnawave

## Security model

- Password hashing: bcrypt
- Auth: JWT (access + refresh in HttpOnly cookies)
- Rate limits on auth and webhook endpoints
- Optional CSRF protection for cookie-based session routes
- Secrets in environment variables only
- Admin action audit logging with actor, target, before/after

## Reliability model

- Webhook idempotency by provider event ID
- Retry with exponential backoff for transient integration failures
- Dead-letter handling after retry limit
- Integration error logs for observability
- Subscription data cache fallback for temporary provider outages

## Deployment model

- Reverse proxy routes:
  - `https://admovich.ru` -> Next.js web app
  - `https://admovich.ru/api` -> NestJS API
  - `https://sub.svc-eclipse.tech` used in subscription URLs from Remnawave
- Stateless app containers for web/api
- Managed PostgreSQL and Redis

## Environment placeholders

- `PLATEGA_MERCHANT_ID`
- `PLATEGA_API_KEY`
- `PLATEGA_WEBHOOK_URL`
- `REMNAWAVE_API_URL`
- `REMNAWAVE_API_KEY`
- `DATABASE_URL`
- `REDIS_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
