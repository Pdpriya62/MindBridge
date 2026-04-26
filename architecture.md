# Architecture Document
## MindBridge — Therapist–Patient Platform

---

## 1. System Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                     CLIENT LAYER                     │
│          Vite + React SPA (port 5173)               │
│   React Router · Axios · Recharts · TailwindCSS     │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/REST (JSON)
┌────────────────────▼────────────────────────────────┐
│                    API LAYER                         │
│           Node.js + Express (port 3001)             │
│     JWT Auth Middleware · bcrypt · cors · dotenv    │
└────────────────────┬────────────────────────────────┘
                     │ mysql2 driver
┌────────────────────▼────────────────────────────────┐
│                  DATABASE LAYER                      │
│                MySQL 8.x (port 3306)                │
│          mindbridge_db schema                       │
└─────────────────────────────────────────────────────┘
```

---

## 2. Directory Structure

```
mindbridge/
├── client/                          # Vite + React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                     # Axios instance + API call functions
│   │   │   ├── axiosInstance.js
│   │   │   ├── auth.api.js
│   │   │   ├── appointments.api.js
│   │   │   ├── mood.api.js
│   │   │   ├── journal.api.js
│   │   │   ├── sessions.api.js
│   │   │   ├── doctors.api.js
│   │   │   └── admin.api.js
│   │   ├── components/              # Shared reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── MoodChart.jsx
│   │   │   ├── MoodCalendar.jsx
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── DoctorCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── patient/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── MoodLog.jsx
│   │   │   │   ├── Journal.jsx
│   │   │   │   ├── Appointments.jsx
│   │   │   │   ├── Sessions.jsx
│   │   │   │   └── Doctors.jsx
│   │   │   ├── doctor/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Schedule.jsx
│   │   │   │   ├── Patients.jsx
│   │   │   │   ├── SessionNotes.jsx
│   │   │   │   └── Appointments.jsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── Users.jsx
│   │   │       └── Doctors.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state (JWT + role)
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── utils/
│   │   │   └── formatters.js
│   │   ├── App.jsx                  # Router setup
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                          # Node.js + Express backend
│   ├── config/
│   │   └── db.js                   # mysql2 pool connection
│   ├── middleware/
│   │   ├── auth.middleware.js       # JWT verify + role check
│   │   └── error.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── patient.routes.js
│   │   ├── doctor.routes.js
│   │   ├── appointment.routes.js
│   │   ├── mood.routes.js
│   │   ├── journal.routes.js
│   │   ├── session.routes.js
│   │   └── admin.routes.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── patient.controller.js
│   │   ├── doctor.controller.js
│   │   ├── appointment.controller.js
│   │   ├── mood.controller.js
│   │   ├── journal.controller.js
│   │   ├── session.controller.js
│   │   └── admin.controller.js
│   ├── models/                      # Raw SQL query functions (no ORM)
│   │   ├── user.model.js
│   │   ├── doctor.model.js
│   │   ├── patient.model.js
│   │   ├── appointment.model.js
│   │   ├── moodlog.model.js
│   │   ├── journal.model.js
│   │   └── session.model.js
│   ├── .env
│   ├── app.js
│   └── package.json
│
└── database/
    ├── schema.sql                   # Full DDL (CREATE TABLE statements)
    ├── seed.sql                     # Sample data
    └── queries.sql                  # Notable named queries used in project
```

---

## 3. Database Schema (MySQL)

### Tables

#### `users`
```sql
CREATE TABLE users (
  user_id     INT AUTO_INCREMENT PRIMARY KEY,
  email       VARCHAR(255) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  role        ENUM('patient', 'doctor', 'admin') NOT NULL,
  full_name   VARCHAR(150) NOT NULL,
  phone       VARCHAR(20),
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_active   TINYINT(1) DEFAULT 1
);
```

#### `doctors`
```sql
CREATE TABLE doctors (
  doctor_id       INT AUTO_INCREMENT PRIMARY KEY,
  user_id         INT NOT NULL UNIQUE,
  specialization  VARCHAR(100),
  bio             TEXT,
  approved        TINYINT(1) DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

#### `patients`
```sql
CREATE TABLE patients (
  patient_id   INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL UNIQUE,
  date_of_birth DATE,
  gender       ENUM('male','female','other'),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

#### `doctor_availability`
```sql
CREATE TABLE doctor_availability (
  availability_id  INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id        INT NOT NULL,
  day_of_week      ENUM('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'),
  start_time       TIME NOT NULL,
  end_time         TIME NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);
```

#### `appointments`
```sql
CREATE TABLE appointments (
  appointment_id   INT AUTO_INCREMENT PRIMARY KEY,
  patient_id       INT NOT NULL,
  doctor_id        INT NOT NULL,
  appointment_date DATE NOT NULL,
  start_time       TIME NOT NULL,
  end_time         TIME NOT NULL,
  status           ENUM('upcoming','completed','cancelled','no_show') DEFAULT 'upcoming',
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);
```

#### `sessions`
```sql
CREATE TABLE sessions (
  session_id      INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id  INT NOT NULL UNIQUE,
  doctor_notes    TEXT,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id)
);
```

#### `mood_logs`
```sql
CREATE TABLE mood_logs (
  mood_id     INT AUTO_INCREMENT PRIMARY KEY,
  patient_id  INT NOT NULL,
  mood_category ENUM('Happy','Sad','Anxious','Calm','Angry','Neutral') NOT NULL,
  intensity   TINYINT NOT NULL CHECK (intensity BETWEEN 1 AND 10),
  notes       TEXT,
  logged_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
);
```

#### `mood_tags`
```sql
CREATE TABLE mood_tags (
  tag_id      INT AUTO_INCREMENT PRIMARY KEY,
  patient_id  INT NOT NULL,
  tag_name    VARCHAR(50) NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
);
```

#### `mood_log_tags` (junction)
```sql
CREATE TABLE mood_log_tags (
  mood_id  INT NOT NULL,
  tag_id   INT NOT NULL,
  PRIMARY KEY (mood_id, tag_id),
  FOREIGN KEY (mood_id) REFERENCES mood_logs(mood_id),
  FOREIGN KEY (tag_id) REFERENCES mood_tags(tag_id)
);
```

#### `journal_entries`
```sql
CREATE TABLE journal_entries (
  entry_id    INT AUTO_INCREMENT PRIMARY KEY,
  patient_id  INT NOT NULL,
  title       VARCHAR(200),
  body        TEXT NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
);
```

---

## 4. REST API Routes

### Auth
| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |

### Patient
| Method | Route | Access |
|---|---|---|
| GET | `/api/patient/dashboard` | Patient |
| GET | `/api/patient/appointments` | Patient |
| POST | `/api/patient/appointments` | Patient |
| DELETE | `/api/patient/appointments/:id` | Patient |
| GET | `/api/patient/sessions` | Patient |
| GET | `/api/patient/mood` | Patient |
| POST | `/api/patient/mood` | Patient |
| GET | `/api/patient/mood/trends` | Patient |
| GET | `/api/patient/journal` | Patient |
| POST | `/api/patient/journal` | Patient |
| PUT | `/api/patient/journal/:id` | Patient |
| DELETE | `/api/patient/journal/:id` | Patient |

### Doctors Directory (Patient-accessible)
| Method | Route | Access |
|---|---|---|
| GET | `/api/doctors` | Patient |
| GET | `/api/doctors/:id/slots` | Patient |

### Doctor
| Method | Route | Access |
|---|---|---|
| GET | `/api/doctor/dashboard` | Doctor |
| GET | `/api/doctor/appointments` | Doctor |
| PUT | `/api/doctor/appointments/:id/status` | Doctor |
| GET | `/api/doctor/patients` | Doctor |
| GET | `/api/doctor/patients/:id/mood` | Doctor |
| GET | `/api/doctor/schedule` | Doctor |
| POST | `/api/doctor/schedule` | Doctor |
| DELETE | `/api/doctor/schedule/:id` | Doctor |
| POST | `/api/doctor/sessions/:appointmentId/notes` | Doctor |
| GET | `/api/doctor/sessions` | Doctor |

### Admin
| Method | Route | Access |
|---|---|---|
| GET | `/api/admin/users` | Admin |
| POST | `/api/admin/users` | Admin |
| PUT | `/api/admin/users/:id` | Admin |
| GET | `/api/admin/doctors` | Admin |
| PUT | `/api/admin/doctors/:id/approve` | Admin |
| GET | `/api/admin/stats` | Admin |

---

## 5. Auth Flow

```
Login Request (email + password)
        │
        ▼
  Fetch user by email from DB
        │
        ▼
  bcrypt.compare(password, hash)
        │
     ┌──┴──┐
   Pass   Fail → 401
     │
     ▼
  Sign JWT { user_id, role, email }
  expires: 24h
        │
        ▼
  Return { token, role, user }
        │
        ▼
  Frontend stores in localStorage
  AuthContext sets user state
  React Router redirects to /[role]/dashboard
```

---

## 6. Key MySQL Query Patterns

- Use `LEFT JOIN` (never OUTER JOIN syntax)
- Use subqueries for complex filters
- Aggregate mood trends with `GROUP BY DATE(logged_at)`
- Slot availability: query `doctor_availability`, subtract booked `appointments` using `NOT IN` subquery
- All queries written as raw SQL in model files using `mysql2` promise API
