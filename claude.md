# CLAUDE.md
## Agent Instructions for MindBridge

This file tells any agentic AI (Claude, Cursor, Copilot, etc.) everything it needs to build, extend, or debug the MindBridge project correctly.

---

## Project Identity

**Name:** MindBridge  
**Type:** DBMS academic project — full-stack web app  
**Purpose:** Therapist–patient management platform

---

## Absolute Tech Stack (do NOT deviate)

| Layer | Technology |
|---|---|
| Frontend | Vite + React (JSX) |
| Styling | TailwindCSS |
| Charts | Recharts |
| HTTP client | Axios |
| Routing | React Router v6 |
| Backend | Node.js + Express |
| Auth | JWT (jsonwebtoken) + bcrypt |
| Database | **MySQL 8.x only** — no ORM, raw SQL via mysql2 |
| DB Driver | mysql2 (promise API) |

---

## Critical MySQL Rules

These rules are **non-negotiable** for this project:

1. **Never use `FULL OUTER JOIN`** — MySQL does not support it. Simulate with `LEFT JOIN UNION RIGHT JOIN` if ever needed.
2. **Always use `LEFT JOIN`**, not `OUTER JOIN`.
3. **Use `TINYINT(1)`** for booleans (0/1), not the `BOOLEAN` type alias in complex queries.
4. **No `RETURNING` clause** — MySQL doesn't support it. Use `INSERT` then `SELECT LAST_INSERT_ID()`.
5. **Use backticks** for table/column names if they conflict with reserved words.
6. **String enums** are defined in the schema — always use exact enum string values.
7. Queries go in `/server/models/` files. Controllers call model functions. No raw SQL in controllers.

---

## Role System

Three roles exist. **Always check role in middleware before any protected route.**

```
patient  → /patient/* routes
doctor   → /doctor/* routes  
admin    → /admin/* routes
```

JWT payload shape:
```json
{ "user_id": 1, "role": "patient", "email": "user@example.com" }
```

Frontend route guards: `<ProtectedRoute role="patient">` wraps patient pages, etc.

---

## Data Privacy Rules (IMPORTANT)

- `sessions.doctor_notes` — **NEVER** include in any API response sent to a patient. This column is only returned in doctor-facing endpoints.
- `journal_entries` — private to the patient who wrote them. No doctor or admin endpoint should expose them.
- Patients cannot see other patients' data. Always filter by `patient_id` from the JWT.

---

## Folder Responsibilities

### `/server/models/`
Raw SQL query functions only. Each file exports async functions.  
Example pattern:
```js
// moodlog.model.js
const pool = require('../config/db');

async function getMoodsByPatient(patientId) {
  const [rows] = await pool.query(
    'SELECT * FROM mood_logs WHERE patient_id = ? ORDER BY logged_at DESC',
    [patientId]
  );
  return rows;
}
```

### `/server/controllers/`
Business logic. Calls model functions, formats responses, handles errors.  
Never write SQL here.

### `/server/routes/`
Express router definitions only.  
Attach middleware: `router.get('/path', authMiddleware, roleCheck('patient'), controller)`

### `/server/middleware/auth.middleware.js`
- `verifyToken` — checks JWT from `Authorization: Bearer <token>` header
- `requireRole(role)` — checks `req.user.role === role`

### `/client/src/api/`
One file per domain. All axios calls centralized here.  
```js
// mood.api.js
import api from './axiosInstance';
export const getMoodLogs = () => api.get('/patient/mood');
export const logMood = (data) => api.post('/patient/mood', data);
```

### `/client/src/context/AuthContext.jsx`
Stores `{ user, token, role }`. Provides `login()` and `logout()`.  
JWT stored in `localStorage` under key `mb_token`.

---

## Database Connection

File: `/server/config/db.js`
```js
const mysql = require('mysql2/promise');
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});
module.exports = pool;
```

---

## Environment Variables

### `/server/.env`
```
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=mindbridge_db
JWT_SECRET=your_jwt_secret_here
```

### `/client/.env`
```
VITE_API_URL=http://localhost:3001/api
```

---

## Key Business Logic

### Appointment Booking
1. Patient queries `GET /api/doctors/:id/slots?date=YYYY-MM-DD`
2. Server fetches doctor's `doctor_availability` for that weekday
3. Server fetches all booked `appointments` for that doctor+date with status `upcoming`
4. Returns available time slots (availability minus booked)
5. Patient POSTs to `POST /api/patient/appointments` with doctor_id, date, start_time, end_time

### Session Creation
- A session row is created **only when** an appointment is marked `completed`
- Doctor then POSTs notes to `POST /api/doctor/sessions/:appointmentId/notes`
- Notes saved to `sessions.doctor_notes`

### Mood Trends Query
```sql
SELECT 
  DATE(logged_at) AS log_date,
  mood_category,
  AVG(intensity) AS avg_intensity,
  COUNT(*) AS entry_count
FROM mood_logs
WHERE patient_id = ?
  AND logged_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY DATE(logged_at), mood_category
ORDER BY log_date ASC;
```

### Doctor Slot Availability
```sql
SELECT da.*
FROM doctor_availability da
WHERE da.doctor_id = ?
  AND da.day_of_week = ?
  AND da.start_time NOT IN (
    SELECT start_time FROM appointments
    WHERE doctor_id = ? 
      AND appointment_date = ?
      AND status = 'upcoming'
  );
```

---

## Frontend Pages Map

| Path | Component | Role |
|---|---|---|
| `/login` | `Login.jsx` | Public |
| `/register` | `Register.jsx` | Public |
| `/patient/dashboard` | `patient/Dashboard.jsx` | Patient |
| `/patient/mood` | `patient/MoodLog.jsx` | Patient |
| `/patient/journal` | `patient/Journal.jsx` | Patient |
| `/patient/appointments` | `patient/Appointments.jsx` | Patient |
| `/patient/sessions` | `patient/Sessions.jsx` | Patient |
| `/patient/doctors` | `patient/Doctors.jsx` | Patient |
| `/doctor/dashboard` | `doctor/Dashboard.jsx` | Doctor |
| `/doctor/appointments` | `doctor/Appointments.jsx` | Doctor |
| `/doctor/patients` | `doctor/Patients.jsx` | Doctor |
| `/doctor/schedule` | `doctor/Schedule.jsx` | Doctor |
| `/doctor/sessions` | `doctor/SessionNotes.jsx` | Doctor |
| `/admin/dashboard` | `admin/Dashboard.jsx` | Admin |
| `/admin/users` | `admin/Users.jsx` | Admin |
| `/admin/doctors` | `admin/Doctors.jsx` | Admin |

---

## Error Handling Convention

Backend responses:
```json
// Success
{ "success": true, "data": { ... } }

// Error
{ "success": false, "message": "Descriptive error message" }
```

HTTP status codes:
- `200` — OK
- `201` — Created
- `400` — Bad request / validation error
- `401` — Unauthorized (no/invalid token)
- `403` — Forbidden (wrong role)
- `404` — Not found
- `500` — Server error

---

## Setup Commands

```bash
# 1. Database
mysql -u root -p < database/schema.sql
mysql -u root -p mindbridge_db < database/seed.sql

# 2. Backend
cd server
npm install
npm run dev        # nodemon app.js on port 3001

# 3. Frontend
cd client
npm install
npm run dev        # Vite on port 5173
```

---

## What NOT to do

- Do not use Sequelize, Prisma, or any ORM
- Do not use MongoDB or any non-MySQL database
- Do not use `FULL OUTER JOIN` syntax
- Do not use `RETURNING` in INSERT statements
- Do not expose `doctor_notes` to patient-facing API responses
- Do not use `useEffect` for auth checks — use `ProtectedRoute` component
- Do not store sensitive data beyond JWT in localStorage
