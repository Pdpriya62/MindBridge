# MindBridge - Project Pitch

## What is MindBridge?

MindBridge is a full-stack web application for managing therapist-patient relationships. It allows patients to book appointments with doctors, log moods, write journals, and view their therapy sessions. Doctors can manage their schedules, view patients, and add session notes. Admins can manage all users and approve doctors.

---

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React + Vite + TailwindCSS |
| Backend | Node.js + Express |
| Database | MySQL 8.x (mysql2 driver) |
| Auth | JWT + bcrypt |
| Charts | Recharts |

---

## Database Schema

### 1. users
Base table for all authenticated users.

| Column | Type | Description |
|--------|------|-------------|
| user_id | INT (PK) | Auto-increment ID |
| email | VARCHAR(255) | Unique email |
| password | VARCHAR(255) | Bcrypt hashed |
| role | ENUM | patient, doctor, admin |
| full_name | VARCHAR(150) | User's full name |
| phone | VARCHAR(20) | Contact number |
| created_at | DATETIME | Account creation time |
| is_active | TINYINT(1) | 1 = active, 0 = disabled |

### 2. doctors
Extended profile for users with role 'doctor'.

| Column | Type | Description |
|--------|------|-------------|
| doctor_id | INT (PK) | Auto-increment ID |
| user_id | INT (FK) | Reference to users |
| specialization | VARCHAR(100) | e.g., Clinical Psychology |
| bio | TEXT | Doctor's description |
| approved | TINYINT(1) | 0 = pending, 1 = approved |

### 3. patients
Extended profile for users with role 'patient'.

| Column | Type | Description |
|--------|------|-------------|
| patient_id | INT (PK) | Auto-increment ID |
| user_id | INT (FK) | Reference to users |
| date_of_birth | DATE | Patient's DOB |
| gender | ENUM | male, female, other |

### 4. doctor_availability
Weekly schedule for each doctor.

| Column | Type | Description |
|--------|------|-------------|
| availability_id | INT (PK) | Auto-increment ID |
| doctor_id | INT (FK) | Reference to doctors |
| day_of_week | ENUM | Monday-Sunday |
| start_time | TIME | e.g., 09:00:00 |
| end_time | TIME | e.g., 17:00:00 |

### 5. appointments
Bookings between patients and doctors.

| Column | Type | Description |
|--------|------|-------------|
| appointment_id | INT (PK) | Auto-increment ID |
| patient_id | INT (FK) | Reference to patients |
| doctor_id | INT (FK) | Reference to doctors |
| appointment_date | DATE | Date of booking |
| start_time | TIME | Start time slot |
| end_time | TIME | End time slot |
| status | ENUM | upcoming, completed, cancelled, no_show |
| created_at | DATETIME | Booking creation time |

### 6. sessions
Created when an appointment is marked 'completed'. Contains doctor's notes.

| Column | Type | Description |
|--------|------|-------------|
| session_id | INT (PK) | Auto-increment ID |
| appointment_id | INT (FK) | Unique reference to appointment |
| doctor_notes | TEXT | Private notes (never exposed to patient) |
| created_at | DATETIME | Session creation time |

### 7. mood_logs
Patient mood tracking entries.

| Column | Type | Description |
|--------|------|-------------|
| mood_id | INT (PK) | Auto-increment ID |
| patient_id | INT (FK) | Reference to patients |
| mood_category | ENUM | Happy, Sad, Anxious, Calm, Angry, Neutral |
| intensity | TINYINT | 1-10 scale |
| notes | TEXT | Optional notes |
| logged_at | DATETIME | Entry time |

### 8. mood_tags
Patient-defined labels for moods.

| Column | Type | Description |
|--------|------|-------------|
| tag_id | INT (PK) | Auto-increment ID |
| patient_id | INT (FK) | Reference to patients |
| tag_name | VARCHAR(50) | Custom tag label |

### 9. mood_log_tags
Many-to-many junction table linking moods to tags.

| Column | Type | Description |
|--------|------|-------------|
| mood_id | INT (FK) | Reference to mood_logs |
| tag_id | INT (FK) | Reference to mood_tags |

### 10. journal_entries
Private journal entries for patients.

| Column | Type | Description |
|--------|------|-------------|
| entry_id | INT (PK) | Auto-increment ID |
| patient_id | INT (FK) | Reference to patients |
| title | VARCHAR(200) | Entry title |
| body | TEXT | Entry content |
| created_at | DATETIME | Creation time |
| updated_at | DATETIME | Last modified time |

---

## Backend API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /login | Login with email/password |
| POST | /register | Register new account |
| POST | /set-password | Set password after registration |

### Patient Routes (`/api/patient`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /dashboard | Get patient dashboard data |
| GET | /appointments | List all appointments |
| POST | /appointments | Book new appointment |
| DELETE | /appointments/:id | Cancel appointment |
| GET | /sessions | View past therapy sessions |

### Doctor Routes (`/api/doctor`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /dashboard | Get doctor dashboard data |
| GET | /appointments | List today's appointments |
| PUT | /appointments/:id/status | Update appointment status |
| GET | /patients | List assigned patients |
| GET | /patients/:id/mood | View patient's mood history |
| GET | /schedule | Get weekly availability |
| POST | /schedule | Add availability slot |
| DELETE | /schedule/:id | Remove availability slot |
| GET | /sessions | List completed sessions |
| POST | /sessions/:appointmentId/notes | Add session notes |

### Admin Routes (`/api/admin`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | List all users |
| POST | /users | Create new user |
| PUT | /users/:id | Update user details |
| GET | /doctors | List all doctors |
| PUT | /doctors/:id/approve | Approve a doctor |
| PUT | /doctors/:id | Update doctor profile |
| GET | /stats | Get system statistics |

### Other Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/doctors | Public doctor directory |
| GET | /api/doctors/:id/slots | Get available time slots |
| GET | /api/mood | Get mood logs (patient) |
| POST | /api/mood | Log new mood |
| GET | /api/journal | Get journal entries |
| POST | /api/journal | Create journal entry |
| PUT | /api/journal/:id | Update journal entry |
| DELETE | /api/journal/:id | Delete journal entry |

---

## Frontend Pages

### Public Pages
| Route | Component | Description |
|-------|-----------|-------------|
| /login | Login.jsx | User login |
| /register | Register.jsx | User registration |

### Patient Pages (`/patient/*`)
| Route | Component | Description |
|-------|-----------|-------------|
| /patient/dashboard | Dashboard.jsx | Overview, upcoming appointments |
| /patient/mood | MoodLog.jsx | Log and view mood trends (Recharts) |
| /patient/journal | Journal.jsx | Private journal entries |
| /patient/appointments | Appointments.jsx | Book/view/cancel appointments |
| /patient/sessions | Sessions.jsx | View completed sessions |
| /patient/doctors | Doctors.jsx | Browse and book doctors |

### Doctor Pages (`/doctor/*`)
| Route | Component | Description |
|-------|-----------|-------------|
| /doctor/dashboard | Dashboard.jsx | Today's schedule overview |
| /doctor/appointments | Appointments.jsx | View and update appointment status |
| /doctor/patients | Patients.jsx | List patients, view mood history |
| /doctor/schedule | Schedule.jsx | Manage weekly availability |
| /doctor/sessions | SessionNotes.jsx | Add notes to completed sessions |

### Admin Pages (`/admin/*`)
| Route | Component | Description |
|-------|-----------|-------------|
| /admin/dashboard | Dashboard.jsx | System stats |
| /admin/users | Users.jsx | Manage all users |
| /admin/doctors | Doctors.jsx | Approve/update doctors |

---

## Key Features

### For Patients
- Register and login
- Browse doctor directory
- Book appointments based on doctor availability
- Log daily moods (1-10 intensity + category)
- Create and manage private journal entries
- View past therapy sessions

### For Doctors
- Manage weekly availability schedule
- View assigned patient appointments
- Update appointment status (upcoming → completed/cancelled)
- View patient mood history
- Add session notes after appointments

### For Admins
- View all users and manage them
- Approve registered doctors
- Update doctor profiles (specialization, bio)
- View system statistics (user counts, etc.)

---

## Authentication Flow

1. User registers with email, password, full name, phone, and role
2. If role is 'doctor', they start as unapproved (pending)
3. User logs in with email/password
4. Server returns JWT token containing: `{ user_id, role, email }`
5. Frontend stores token in localStorage
6. Protected routes check JWT and role before allowing access

---

## How to Run

### Database Setup
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p mindbridge_db < database/seed.sql
```

### Backend
```bash
cd server
npm install
npm run dev    # Runs on port 3001
```

### Frontend
```bash
cd client
npm install
npm run dev    # Runs on port 5173
```

---

## Important Security Notes

- Doctor notes (`sessions.doctor_notes`) are **never** returned to patient API responses
- Journal entries are private to each patient - other patients cannot see them
- Passwords are hashed using bcrypt
- All protected endpoints require valid JWT token
- Role-based middleware prevents unauthorized access

---

## File Structure

```
Therapist/
├── database/
│   ├── schema.sql      # All MySQL tables
│   └── seed.sql        # Sample data
├── server/
│   ├── config/db.js    # MySQL connection pool
│   ├── models/         # Raw SQL queries
│   ├── controllers/    # Business logic
│   ├── routes/         # API endpoints
│   ├── middleware/    # Auth & error handling
│   └── app.js          # Express app entry
├── client/
│   ├── src/
│   │   ├── api/        # Axios API calls
│   │   ├── context/   # Auth context
│   │   ├── components/# Shared components
│   │   └── pages/     # Role-based pages
│   └── package.json
└── pitch.md            # This file
```