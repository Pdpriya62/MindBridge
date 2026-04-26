<div align="center">

# 🧠 MindBridge

### *Where healing meets technology*

A full-stack therapist–patient management platform built for modern mental health care.  
Role-based dashboards · Mood analytics · Secure session notes · Appointment scheduling

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)

</div>

---

## 🎯 The Pitch

Mental health care is broken by friction — patients struggle to track how they feel between sessions, therapists have no visibility into patient well-being outside of appointments, and clinic administrators juggle spreadsheets. **MindBridge** removes that friction.

It is a unified web platform where patients journal, log moods, and book appointments; therapists manage their schedule, review patient trends, and write private session notes; and admins govern the entire platform — all in one place, secured by role-based authentication.

---

## ❗ Problem Statement

Mental health professionals and their patients face significant operational and continuity-of-care challenges:

- **Fragmented tools** — Mood tracking apps, scheduling tools, and note-taking systems are all separate, forcing context switches and data loss.
- **No between-session visibility** — Therapists have no insight into how a patient feels between appointments, making sessions reactive rather than proactive.
- **Patient passivity** — Patients lack a structured way to record their emotional state, reflect through journaling, or easily reschedule care.
- **Administrative overhead** — Clinic admins manually approve doctors, manage users, and pull statistics from disconnected sources.
- **Privacy concerns** — Session notes from therapists must never be accessible to patients, requiring careful API-level access control.

---

## ✅ Solution

MindBridge is a **relational-database-backed, role-aware web application** that addresses each pain point:

| Problem | MindBridge Solution |
|---|---|
| Fragmented tools | Single platform for scheduling, journaling, mood tracking, and notes |
| No between-session visibility | Therapists can view patient mood trends and history in real time |
| Patient passivity | Structured mood logger with intensity, categories, tags, and trend charts |
| Administrative overhead | Admin panel with user management, doctor approval, and platform stats |
| Privacy concerns | Session notes are API-gated to doctors only — never exposed to patient routes |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.2 | UI component library |
| **Vite** | 5.x | Build tool & development server |
| **React Router DOM** | 6.22 | Client-side routing & protected routes |
| **Axios** | 1.6 | HTTP client with JWT interceptor |
| **Recharts** | 2.12 | Mood trend line charts |
| **TailwindCSS** | 3.4 | Utility-first CSS framework |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | JavaScript runtime |
| **Express** | 4.18 | HTTP server framework |
| **MySQL2** | 3.7 | MySQL driver (promise API, no ORM) |
| **bcrypt** | 5.1 | Password hashing |
| **jsonwebtoken** | 9.0 | JWT-based authentication |
| **cors** | 2.8 | Cross-origin request handling |
| **dotenv** | 16.4 | Environment variable management |
| **nodemon** *(dev)* | 3.0 | Auto-restart on file change |

### Database
| Technology | Details |
|---|---|
| **MySQL** | Version 8.x |
| **Schema** | 10 relational tables with FK constraints |
| **Query style** | Raw SQL via `mysql2` promise API — no ORM |

---

## ✨ Feature Listing

### 👤 Patient Features

#### Dashboard
- Summary cards: next appointment, recent mood, daily streak counter
- Quick-log mood shortcut
- Preview of most recent journal entries

#### 📊 Mood Logging & Analytics
- Log mood with: **category** (Happy / Sad / Anxious / Calm / Angry / Neutral), **intensity** (1–10 scale), **free-text notes**, and **custom tags**
- Interactive **line chart** showing mood trends over time
- Filter by date range, tag, or mood category
- Full mood history log

#### 📓 Private Journal
- Create, edit, and delete personal journal entries (title + body)
- Entries are **strictly private** — never accessible via doctor or admin APIs
- Keyword search and date filtering

#### 📅 Appointments
- Browse all available doctors with their specializations
- View and book open time slots
- View upcoming and past appointments in a unified list
- Cancel upcoming appointments

#### 🔍 Doctor Directory
- Browse all registered & approved doctors
- See specialization, bio, and weekly availability
- Filter by availability

#### 📋 Sessions
- View list of completed therapy sessions (date, doctor, duration)
- Doctor's private notes are **never shown** here

---

### 🩺 Doctor Features

#### Dashboard
- Today's appointment list at a glance
- Mood trend summaries for assigned patients
- Pending / upcoming session count

#### 🗓️ Schedule Management
- Set weekly recurring availability (day + time slot)
- View calendar of all booked appointments
- Remove availability slots as needed

#### 👥 Patient Management
- View all patients who have booked with them
- Read-only access to patient mood log history and trends
- View past sessions conducted with each patient

#### 🔒 Private Session Notes
- After marking an appointment as complete, write private clinical notes
- Notes are **doctor-only** — never exposed through any patient-facing API endpoint

#### Appointment Management
- View all upcoming and historical appointments
- Mark appointments as `completed`, `cancelled`, or `no_show`

---

### ⚙️ Admin Features

#### User Management
- View, create, and deactivate patient/doctor accounts
- Reset user passwords

#### Doctor Management
- Approve newly registered doctors before they appear in the directory
- Edit doctor profiles (specialization, bio)

#### Platform Overview
- Total users, appointments, and session statistics
- High-level analytics dashboard

---

## 🏗️ System Architecture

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
                     │ mysql2 promise driver
┌────────────────────▼────────────────────────────────┐
│                  DATABASE LAYER                      │
│                MySQL 8.x (port 3306)                │
│          mindbridge_db — 10 relational tables       │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
mindbridge/
├── client/                        # Vite + React frontend
│   └── src/
│       ├── api/                   # Axios instance + per-domain API functions
│       ├── components/            # Shared components (Navbar, MoodChart, ProtectedRoute)
│       ├── context/               # AuthContext — global JWT + role state
│       ├── hooks/                 # useAuth hook
│       ├── pages/
│       │   ├── auth/              # Login, Register
│       │   ├── patient/           # Dashboard, MoodLog, Journal, Appointments, Sessions, Doctors
│       │   ├── doctor/            # Dashboard, Schedule, Patients, Appointments, SessionNotes
│       │   └── admin/             # Dashboard, Users, Doctors
│       └── utils/                 # Date/time formatters
│
├── server/                        # Node.js + Express backend
│   ├── config/db.js               # MySQL connection pool
│   ├── middleware/                 # JWT auth + global error handler
│   ├── routes/                    # 7 route namespaces
│   ├── controllers/               # Business logic (5 controllers)
│   └── models/                    # Raw SQL query functions (8 models, no ORM)
│
└── database/
    ├── schema.sql                  # DDL — run first
    ├── seed.sql                    # Sample data — run second
    └── queries.sql                 # Reference / complex named queries
```

---

## 🔌 API Reference

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create new account |
| `POST` | `/api/auth/login` | Public | Login & receive JWT |

### Patient
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/patient/dashboard` | Dashboard summary |
| `GET` | `/api/patient/appointments` | List appointments |
| `POST` | `/api/patient/appointments` | Book appointment |
| `DELETE` | `/api/patient/appointments/:id` | Cancel appointment |
| `GET` | `/api/patient/sessions` | View past sessions |
| `GET` | `/api/patient/mood` | Mood log history |
| `POST` | `/api/patient/mood` | Log a mood entry |
| `GET` | `/api/patient/mood/trends` | Trend data for chart |

### Doctor
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/doctor/dashboard` | Dashboard summary |
| `GET` | `/api/doctor/appointments` | All appointments |
| `PUT` | `/api/doctor/appointments/:id/status` | Update status |
| `GET` | `/api/doctor/patients` | List assigned patients |
| `GET` | `/api/doctor/patients/:id/mood` | Patient mood trends |
| `GET/POST/DELETE` | `/api/doctor/schedule` | Manage availability |
| `POST` | `/api/doctor/sessions/:appointmentId/notes` | Write session notes |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| `GET/POST/PUT` | `/api/admin/users` | Manage user accounts |
| `GET` | `/api/admin/doctors` | List all doctors |
| `PUT` | `/api/admin/doctors/:id/approve` | Approve a doctor |
| `GET` | `/api/admin/stats` | Platform statistics |

### Public
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/doctors` | Browse doctor directory |
| `GET` | `/api/doctors/:id/slots` | Get available slots |
| `GET` | `/api/health` | Server health check |

---

## 🗄️ Database Schema

### Core Tables

| Table | Primary Key | Description |
|---|---|---|
| `users` | `user_id` | All platform users (role: patient / doctor / admin) |
| `patients` | `patient_id` | Patient profile (extends `users`) |
| `doctors` | `doctor_id` | Doctor profile + approval flag (extends `users`) |
| `doctor_availability` | `availability_id` | Weekly recurring time slots per doctor |
| `appointments` | `appointment_id` | Bookings linking patient ↔ doctor |
| `sessions` | `session_id` | Completed appointments + private doctor notes |
| `mood_logs` | `mood_id` | Per-patient mood entries |
| `mood_tags` | `tag_id` | User-defined mood tags |
| `mood_log_tags` | `(mood_id, tag_id)` | Junction: many-to-many mood ↔ tag |
| `journal_entries` | `entry_id` | Private patient journal entries |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MySQL 8.x running locally
- npm

### 1. Database Setup
```bash
# Create schema and tables
mysql -u root -p < database/schema.sql

# Load sample data
mysql -u root -p mindbridge_db < database/seed.sql
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=mindbridge_db
JWT_SECRET=mindbridge_super_secret_key_change_in_prod
```

```bash
npm run dev
# API runs at http://localhost:3001
```

### 3. Frontend Setup
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:3001/api
```

```bash
npm run dev
# App runs at http://localhost:5173
```

> **Windows shortcut:** Run `setup.bat` once, then `run.bat` to launch both servers together.

---

## 🔐 Seed Accounts

All seed accounts use password: **`password123`**

| Email | Role |
|---|---|
| admin@mindbridge.com | Admin |
| dr.arjun@mindbridge.com | Doctor |
| dr.priya@mindbridge.com | Doctor |
| patient.ravi@gmail.com | Patient |
| patient.ananya@gmail.com | Patient |

---

## 🔒 Security Design

| Concern | Approach |
|---|---|
| Passwords | Hashed with `bcrypt` — never stored in plaintext |
| Auth tokens | JWT signed with secret, expires in **24 hours** |
| Role enforcement | Middleware validates role on every protected route |
| Session notes privacy | Doctor notes are queried only through doctor-authenticated routes |
| SQL injection | Parameterized queries via `mysql2` prepared statements |
| CORS | Configured via `cors` package on all API responses |

---

## 📋 Non-Functional Requirements

- All DB queries use **MySQL-compatible SQL** (LEFT JOIN + UNION pattern; no OUTER JOIN syntax)
- JWT tokens expire in **24 hours**
- API returns appropriate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`)
- Frontend is **fully responsive** — desktop-first, mobile-friendly
- No third-party OAuth (no Google/GitHub login)

---

## 🚫 Out of Scope (v1.0)

- Real-time chat or video sessions
- Payment & billing integration
- Email / SMS notifications
- Mobile native apps (iOS / Android)

---

## 👤 User Roles Summary

| Role | Core Capabilities |
|---|---|
| **Patient** | Book appointments · Log mood · Write journals · View sessions · Browse doctors |
| **Doctor** | Manage schedule · View patient mood trends · Write session notes · Update appointment status |
| **Admin** | Approve doctors · Manage all users · View platform-wide statistics |

---

<div align="center">

Built as a DBMS academic project · MindBridge v1.0

</div>
