# Sweety — Glucose Tracker

A private glucose tracker built with React, Vite, Express and PostgreSQL.

## Features
- Registration and sign-in with bcrypt password hashing and HTTP-only session cookies.
- User-scoped reading access. Every reading query is scoped to the authenticated user ID.
- Create, read, update and delete glucose readings.
- Four daily slots: morning/fasting, after breakfast, after lunch and after dinner.
- Database constraints for 40–600 mg/dL and one reading per slot per day.
- Daily, current-month and previous-month summaries with count, minimum, maximum and one-decimal average.
- Responsive dashboard, monthly trend chart and recent-reading history.

## Requirements
Node.js 20+ and PostgreSQL 14+.

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` and a random `JWT_SECRET` of at least 32 characters.
3. Create a PostgreSQL database.
4. Run `npm install`, then `npm run dev` from the root.
5. Open `http://localhost:5173`; the API runs on port 4000.

The API creates the required tables and indexes at startup.

## Demo data
Set `DEMO_PASSWORD` to a unique password with at least 12 characters and optionally set `DEMO_EMAIL`. Run `npm run seed --workspace server`. The script creates or updates the demo user and inserts four sample readings for the previous day. It does not print or store the password in source control.

## API
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET /api/readings`, `POST /api/readings`, `PUT /api/readings/:id`, `DELETE /api/readings/:id`
- `GET /api/reports/daily?date=YYYY-MM-DD`
- `GET /api/reports/monthly?month=YYYY-MM`
- `GET /api/reports/overview`

All reading and report endpoints require authentication. Values must be integers from 40 to 600 mg/dL. Future dates are rejected. A unique database constraint prevents duplicate slots for one user and date. The API uses an HTTP-only, secure-in-production cookie and rate limits authentication requests.

## Tests and build
- `npm test` runs reading-validation tests.
- `npm run build` creates the production frontend in `client/dist`.

## Vercel deployment
The repository is linked to the Vercel project `sweety-glucose-tracker`. The React frontend builds from `client/dist`; the Express API is exposed through Vercel Node functions in `api/`.

Set these project environment variables in Vercel for Production and Preview:
- `DATABASE_URL`: connection string for a dedicated managed PostgreSQL database. Use the provider's pooled connection string if required.
- `JWT_SECRET`: a random secret with at least 32 characters.
- `CLIENT_ORIGIN`: the exact public Vercel domain, for example `https://sweety-glucose-tracker-samarth-3d1c.vercel.app`.
- `NODE_ENV`: `production`.

Set `VITE_API_URL` only when the API is hosted on a different origin. When frontend and API use the same Vercel deployment, leave it empty.

After setting environment variables, redeploy. Run the seed script against the same production database only if demo data is needed. Never commit secrets or use a personal production database for demo data.

## Design notes
The frontend uses a restrained neutral palette, clear type hierarchy, generous spacing and responsive layouts. The app is a health-record tool, not a diagnostic service. It does not interpret readings or provide medical advice.
