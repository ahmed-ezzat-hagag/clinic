# Clinic Frontend

React frontend for Clinic Management System.

## Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Update `VITE_API_URL` in `.env` if your backend API is hosted elsewhere.

## Run

```bash
npm run dev
```

Open `http://localhost:4173` in your browser.

## Build

```bash
npm run build
```

## Notes

- The frontend uses React Router, Tailwind CSS, and React Query
- The default backend API URL is `http://localhost:5000/api/v1`
- Make sure the backend server is running before using the frontend in development mode
