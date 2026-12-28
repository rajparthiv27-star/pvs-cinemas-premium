# PVS Cinemas Backend

Node.js + Express + MongoDB REST API for the PVS Cinemas frontend demo.

## 1. Requirements
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## 2. Install and configure
```bash
npm install
```
Copy `.env.example` to `.env`, then set `MONGODB_URI` and a long random `JWT_SECRET`.
Set a strong `ADMIN_PASSWORD` (12+ characters). Do not share `.env` or upload it to GitHub.

## 3. Start the API
```bash
npm run dev
```
API base URL: `http://localhost:5000/api`
Health check: `GET http://localhost:5000/api/health`

Create the first admin account in another terminal:
```bash
node scripts/create-admin.js
```

## 4. Main endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user (Bearer token) |
| GET | `/api/movies` | Active movies |
| GET | `/api/theatres` | Active theatres |
| GET | `/api/shows?date=YYYY-MM-DD` | Shows for a date |
| GET | `/api/shows/:id/seats` | Seat availability |
| POST | `/api/bookings` | Demo seat booking (Bearer token) |
| GET | `/api/bookings/mine` | Customer bookings |
| GET | `/api/admin/stats` | Admin dashboard stats |
| POST | `/api/admin/movies` | Add movie (admin token) |
| POST | `/api/admin/theatres` | Add theatre (admin token) |
| POST | `/api/admin/shows` | Create show and seat map (admin token) |

For protected routes, send `Authorization: Bearer YOUR_TOKEN`.

## 5. Example request bodies

Register:
```json
{ "name": "Sample User", "email": "user@example.com", "password": "sample-pass-123" }
```

Login:
```json
{ "email": "user@example.com", "password": "sample-pass-123" }
```

Create movie (admin):
```json
{ "title": "Sample Movie", "language": "Tamil", "genre": "Action", "durationMinutes": 145, "certificate": "U/A", "posterUrl": "https://example.com/poster.jpg", "synopsis": "Demo synopsis" }
```

Create theatre (admin):
```json
{ "name": "PVS Cinemas - Main Branch", "city": "Chennai", "address": "Enter theatre address" }
```

Create show (admin):
```json
{ "movie": "MOVIE_OBJECT_ID", "theatre": "THEATRE_OBJECT_ID", "screenName": "Screen 1", "startsAt": "2027-01-01T18:30:00.000Z", "pricePerSeat": 180, "seatRows": 8, "seatsPerRow": 10, "language": "Tamil", "format": "2D" }
```

## Important demo limitations
- The booking route is a **demo confirmation**, not a real payment flow. It must not be presented as paid ticketing.
- Production payment needs a provider order flow, server-side signature/webhook verification, refunds and reconciliation.
- Seat booking uses a MongoDB transaction; use a replica set (MongoDB Atlas supports this) for transaction support.
- Add email/SMS delivery, cancellation rules, audit logs, stronger validation, tests and production deployment configuration before launch.
- Movie titles, posters, theatres, prices and showtimes must be entered from verified PVS data. This starter does not fetch live cinema listings.
