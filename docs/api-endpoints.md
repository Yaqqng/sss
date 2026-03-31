# Backend API Endpoints

## Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `POST /api/auth/password/forgot`
- `POST /api/auth/password/reset`

## Cabinet

- `GET /api/cabinet/me`
- `PATCH /api/cabinet/me/password`
- `GET /api/cabinet/subscription`
- `POST /api/cabinet/subscription/refresh`
- `GET /api/cabinet/payments`
- `POST /api/cabinet/payments/create`

## Webhooks

- `POST /api/webhooks/platega`

## Admin

- `GET /api/admin/users?search=...`
- `GET /api/admin/users/:id/payments`
- `PATCH /api/admin/subscriptions/:id/url`
- `POST /api/admin/subscriptions/:id/disable`
- `POST /api/admin/subscriptions/:id/sync`
- `GET /api/admin/audit-logs`

## Integrations

- `POST /api/integrations/remnawave/sync/:userId`
- `POST /api/integrations/remnawave/disable/:userId`
