# Servora API

## Local setup

Create `backend/.env` with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=use_a_long_random_secret
PORT=5000
```

Set `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PHONE`, and `ADMIN_PASSWORD` in the same file to provision the administrator. From the backend folder, run `npm run create-admin`, then start the API with `npm run dev`. Rerunning the setup command updates the existing admin's password and profile from these values.

The public registration endpoint accepts only `customer` and `worker` roles. Admin accounts must be provisioned with the setup script.

## Vercel and Render deployment

- In Vercel, set `VITE_API_URL` to the Render service's public URL followed by `/api` (for example, `https://your-service.onrender.com/api`), then redeploy the frontend. Do not use `localhost` for this value.
- In Render, set `CORS_ORIGINS` to the exact public Vercel origin, including `https://` and without a trailing slash (for example, `https://your-app.vercel.app`). For multiple Vercel domains, separate origins with commas. You can set `FRONTEND_URL` instead for a single origin.
- Set `MONGO_URI` and `JWT_SECRET` in Render as well. The server does not start listening until MongoDB connects.

## Authentication

All JSON requests should use `Content-Type: application/json`. Register a customer or worker:

```http
POST /api/auth/register
```

```json
{
  "name": "Test Customer",
  "email": "customer@example.com",
  "phone": "9876543210",
  "password": "replace-with-a-private-password",
  "role": "customer"
}
```

Login at `POST /api/auth/login` with `email`, `password`, and the account `role`. The response contains a JWT token. Send it on protected requests as:

```http
Authorization: Bearer <token>
```

Each successful login has its own server-side session record. Sign out with `POST /api/auth/logout` and the same bearer token to revoke that login immediately. The frontend stores the token in per-tab `sessionStorage`, so logging in as another account in a separate tab does not replace the first tab's session. After upgrading, sign in again to create a revocable session for existing accounts.

## Booking workflow

- `GET /api/bookings` lists the signed-in user's bookings; workers see their assigned and available jobs; admins see all bookings.
- `POST /api/bookings` is customer-only. Body fields: `serviceName`, ISO-8601 `bookingDate`, numeric `amount`, and `address`.
- `PATCH /api/bookings/:id/accept` lets a worker atomically claim an available booking.
- `PATCH /api/bookings/:id/status` lets customers cancel their own pending bookings, workers advance their assigned jobs, and admins manage booking status.

## Administration

- `GET /api/admin/overview` returns platform and booking totals.
- `GET /api/admin/users` lists accounts. Optional `search` and `role` query parameters are supported.

These endpoints require an administrator JWT.
