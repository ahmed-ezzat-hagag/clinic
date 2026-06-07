# Doctor Clinic Management System

A complete MERN clinic management system with separate backend and frontend apps.

## Structure

- `backend/` — Node.js + Express + MongoDB backend API
- `frontend/` — React + Vite + Tailwind frontend application

## Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` values, then seed sample data:

```bash
npm run seed
```

Start the backend server locally:

```bash
npm run dev
```

## Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

Update `VITE_API_URL` in `.env` if your backend is hosted elsewhere, then run:

```bash
npm run dev
```

Open `http://localhost:4173` in your browser.

## Testing & integration

### Backend unit/integration tests

```bash
cd backend
npm test
```

### Backend runtime integration checks

```bash
cd backend
npm run test:integration
```

> `npm run test:integration` requires the backend server to be running at `http://localhost:5000` by default.

### Frontend production build

```bash
cd frontend
npm run build
```

## Notes

- Backend API is versioned under `/api/v1`
- Frontend communicates with backend through `VITE_API_URL`
- Auth uses JWT access and refresh tokens with cookie-based refresh rotation
- For local development, ensure `MONGO_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are set in `backend/.env`
