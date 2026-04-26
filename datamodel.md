# MindBridge — Data Model & ER Relationships

## Entity Relationship Overview

```
users ──────────────── doctors ──────────────── doctor_availability
  │                       │
  │                       │
  └──── patients           └──── appointments ──── sessions
            │                         │
            │                         │
            ├──── mood_logs ──── mood_log_tags ──── mood_tags
            │
            └──── journal_entries
```

---

## Relationships

| Relationship | Type | Description |
|---|---|---|
| users → doctors | 1:1 | Every doctor is a user; user_id is unique FK in doctors |
| users → patients | 1:1 | Every patient is a user; user_id is unique FK in patients |
| doctors → doctor_availability | 1:N | A doctor has many weekly availability slots |
| patients → appointments | 1:N | A patient can have many appointments |
| doctors → appointments | 1:N | A doctor can have many appointments |
| appointments → sessions | 1:1 | Each completed appointment yields one session record |
| patients → mood_logs | 1:N | A patient logs many moods over time |
| mood_logs → mood_log_tags | N:M | A mood log can have multiple tags (junction table) |
| patients → mood_tags | 1:N | A patient owns their own tags |
| patients → journal_entries | 1:N | A patient writes many journal entries |

---

## Key Constraints

- `users.email` — UNIQUE (no duplicate accounts)
- `doctors.user_id` — UNIQUE (one doctor profile per user)
- `patients.user_id` — UNIQUE (one patient profile per user)
- `sessions.appointment_id` — UNIQUE (one session per appointment)
- `mood_log_tags (mood_id, tag_id)` — Composite PRIMARY KEY (no duplicate tag on same log)
- `mood_logs.intensity` — CHECK constraint: 1–10 only

---

## Data Flow Diagrams

### Patient Books Appointment
```
Patient selects doctor
        ↓
GET /api/doctors/:id/slots?date=YYYY-MM-DD
        ↓
Query doctor_availability WHERE doctor_id = ? AND day_of_week = ?
Subtract booked slots: WHERE start_time NOT IN (SELECT from appointments WHERE date=? AND status='upcoming')
        ↓
Return available slots to frontend
        ↓
Patient selects slot → POST /api/patient/appointments
        ↓
INSERT INTO appointments → Return appointment_id
```

### Appointment → Session Flow
```
Doctor views appointment
        ↓
PUT /api/doctor/appointments/:id/status { status: 'completed' }
        ↓
UPDATE appointments SET status = 'completed'
INSERT INTO sessions (appointment_id) VALUES (?)   ← triggered in controller
        ↓
Doctor adds notes → POST /api/doctor/sessions/:appointmentId/notes
        ↓
UPDATE sessions SET doctor_notes = ?
```

### Mood Log with Tags
```
Patient logs mood (category + intensity + notes)
        ↓
POST /api/patient/mood { mood_category, intensity, notes, tag_ids[] }
        ↓
INSERT INTO mood_logs → get LAST_INSERT_ID() as mood_id
        ↓
For each tag_id in tag_ids:
  INSERT INTO mood_log_tags (mood_id, tag_id)
        ↓
Return new mood log with tags
```

### Auth Flow
```
POST /api/auth/login { email, password }
        ↓
SELECT user WHERE email = ?
        ↓
bcrypt.compare(password, stored_hash)
        ↓
  Pass → JWT.sign({ user_id, role, email }, JWT_SECRET, { expiresIn: '24h' })
  Fail → 401 Unauthorized
        ↓
Return { token, user: { user_id, full_name, role } }
        ↓
Frontend: localStorage.setItem('mb_token', token)
AuthContext.setUser({ ...user })
React Router: navigate(`/${role}/dashboard`)
```

---

## Indexed Columns (recommended for performance)

```sql
-- Add these after schema creation for better query performance
CREATE INDEX idx_appointments_patient   ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor    ON appointments(doctor_id);
CREATE INDEX idx_appointments_date      ON appointments(appointment_date);
CREATE INDEX idx_mood_logs_patient      ON mood_logs(patient_id);
CREATE INDEX idx_mood_logs_logged_at    ON mood_logs(logged_at);
CREATE INDEX idx_journal_patient        ON journal_entries(patient_id);
CREATE INDEX idx_availability_doctor    ON doctor_availability(doctor_id);
```
