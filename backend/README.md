# Clinic Backend

Backend for Doctor Clinic Management System.

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Seed sample data:

```bash
npm run seed
```

4. Run the development server:

```bash
npm run dev
```

## Environment variables

Required values in `backend/.env`:

- `PORT` — backend port (default: `5000`)
- `MONGO_URI` — MongoDB connection string
- `JWT_ACCESS_SECRET` — secret for access tokens
- `JWT_REFRESH_SECRET` — secret for refresh tokens
- `FRONTEND_URL` — allowed frontend origin for CORS
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` — SMTP settings for email notifications

## Testing

Run Jest tests:

```bash
npm test
```

Run runtime integration checks against a live backend:

```bash
npm run test:integration
```

## Notes

- API routes are mounted under `/api/v1`
- Health endpoint is available at `/health`
- `test:integration` uses `backend/src/utils/integrationTest.js` to verify key endpoints
