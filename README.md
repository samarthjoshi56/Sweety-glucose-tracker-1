# Sweety — Glucose Tracker

A private glucose tracker built with React, Express and PostgreSQL.

## Features
- Registration and sign-in with bcrypt password hashing and HTTP-only session cookies.
- User-scoped reading access.
- Create, read, update and delete glucose readings.
- Four daily slots: morning/fasting, after breakfast, after lunch and after dinner.
- Database constraints for 40–600 mg/dL and one reading per slot per day.
- Daily, current-month and previous-month summaries with count, minimum, maximum and one-decimal average.
- Responsive dashboard and monthly trend chart.

## Requirements
Node.js 20+ and PostgreSQL 14+.

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` and a random `JWT_SECRET` of at least 32 characters.
3. Create a PostgreSQL database.
4. Run `npm install`, then `npm run dev` from the root.
5. Open `http://localhost:5173`; the API runs on port 4000.

Tables and indexes are created at API startup. Use managed PostgreSQL in production.

## API
`POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
`GET/POST /api/readings`, `PUT/DELETE /api/readings/:id`.
`GET /api/reports/daily?date=YYYY-MM-DD`, `GET /api/reports/monthly?month=YYYY-MM`, `GET /api/reports/overview`.

## Deployment
Deploy the frontend to Vercel. Deploy the Express API to a Node host that supports a persistent process and use managed PostgreSQL. Set `VITE_API_URL` at frontend build time. Set `DATABASE_URL`, `JWT_SECRET`, `CLIENT_ORIGIN` and `NODE_ENV=production` on the API host. A Vercel frontend deployment alone does not host the Express API or PostgreSQL.
