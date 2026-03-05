# Movie Booking Backend

Node.js + Express + MongoDB backend following MVC with JWT auth.

## Getting Started

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```bash
npm install
```

3. Start in development (with Nodemon):

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

Healthcheck: `GET http://localhost:4000/health`

## API Overview

- Auth
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
- Movies
  - `GET /api/movies`
  - `GET /api/movies/:id`
  - `POST /api/movies` (admin)
  - `PATCH /api/movies/:id` (admin)
  - `DELETE /api/movies/:id` (admin)
- Bookings (authenticated)
  - `POST /api/bookings`
  - `GET /api/bookings/me`
  - `GET /api/bookings/:id`
  - `DELETE /api/bookings/:id`

See inline code comments for payload shapes and logic.
