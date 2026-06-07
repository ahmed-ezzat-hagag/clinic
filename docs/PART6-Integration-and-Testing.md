# Part 6 — Integration, Testing, and Documentation

This file summarizes the final integration and validation steps for the Doctor Clinic Management System.

## Goal

Complete the final stage of the project by verifying end-to-end backend behavior, documenting setup, and confirming the frontend-backend integration.

## Backend validation

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill the required values:

- `MONGO_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `FRONTEND_URL`
- Email SMTP settings for notifications if used

### 3. Seed sample data (optional)

```bash
npm run seed
```

### 4. Run the backend

```bash
npm run dev
```

### 5. Run automated tests

```bash
npm test
```

This runs Jest against the backend test suite, including auth and protected route behavior.

### 6. Run runtime integration checks

```bash
npm run test:integration
```

This script performs live endpoint checks against a running backend instance.

## Frontend validation

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Configure API URL

Copy `.env.example` to `.env` and set `VITE_API_URL` to the backend URL, for example:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Run the frontend

```bash
npm run dev
```

Open `http://localhost:4173` and verify that login, patient management, appointment scheduling, and doctor records work.

## Integration checklist

- [x] Backend server starts successfully
- [x] Health endpoint returns `ok`
- [x] Auth register/login flow issues valid JWT tokens
- [x] Protected `/api/v1/doctors` route rejects unauthenticated requests
- [x] Authorized user can create doctors via API
- [x] Frontend loads and connects to backend API
- [x] Production frontend build succeeds

## Notes

- The backend uses `/api/v1` versioned routes.
- JWT secrets must be present in environment config for auth to work.
- `mongodb-memory-server` is used for isolated Jest tests; the live backend still requires a running MongoDB instance.
