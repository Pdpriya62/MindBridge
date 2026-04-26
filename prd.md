# Product Requirements Document
## MindBridge — Therapist–Patient Management Platform

**Version:** 1.0  
**Type:** DBMS Academic Project  
**Stack:** Vite + React · Node.js · MySQL

---

## 1. Overview

MindBridge is a web application that connects therapists (doctors) and their patients on a single platform. It supports session tracking, mood logging with analytics, journal entries, appointment scheduling, and administrative oversight — all backed by a relational MySQL database.

---

## 2. User Roles

| Role | Description |
|---|---|
| **Patient** | Books appointments, logs mood, writes journals, views sessions |
| **Doctor** | Manages schedule, views patient sessions/moods, writes private notes |
| **Admin** | Manages all users, doctors, and platform data |

---

## 3. Authentication

- Single login page with role-based access (patient / doctor / admin)
- JWT-based sessions stored in localStorage
- Passwords hashed with bcrypt
- Role determined from DB on login; redirects to role-specific dashboard

---

## 4. Feature Requirements

### 4.1 Patient Features

#### Dashboard
- Summary cards: next appointment, recent mood, streak counter
- Quick-log mood button
- Recent journal entries preview

#### Mood Log
- Log mood with: category (Happy / Sad / Anxious / Calm / Angry / Neutral), numeric intensity (1–10), free-text notes, tags (user-defined)
- View mood history as line chart (trend over time)
- Filter by date range, tag, category
- Mood calendar heatmap (color by category)

#### Journal
- Create, edit, delete private journal entries (title + rich text body)
- Entries are private — not visible to doctors
- Search by keyword, filter by date

#### Appointments
- Browse all doctors and their available slots
- Book an appointment from open slots
- View upcoming and past appointments
- Cancel upcoming appointments (with configurable window)

#### Doctors Directory
- List all registered doctors with specialization, bio, and available days
- Filter by availability

#### Sessions
- View list of completed sessions (date, doctor, duration)
- No access to doctor's private session notes

---

### 4.2 Doctor Features

#### Dashboard
- Today's appointments list
- Patient mood trend summaries (for assigned patients)
- Pending/upcoming session count

#### Schedule Management
- Set weekly recurring availability (day + time slots)
- Block specific dates
- View calendar of all booked appointments

#### Patient Management
- View list of all patients who have booked with them
- View patient's mood log history and trends (read-only)
- View patient's past sessions with this doctor

#### Session Notes
- After a session (appointment marked complete), write private notes
- Notes are only visible to the doctor — never exposed to patient API

#### Appointments
- View all upcoming and past appointments
- Mark appointments as completed / cancelled / no-show

---

### 4.3 Admin Features

#### User Management
- View, create, deactivate patient and doctor accounts
- Reset passwords

#### Doctor Management
- Approve new doctor registrations
- Edit doctor profile (specialization, bio)

#### Platform Overview
- Total users, appointments, sessions stats
- Basic analytics dashboard

---

## 5. Non-Functional Requirements

- All DB queries use only MySQL-compatible SQL (no OUTER JOIN syntax; use LEFT JOIN + UNION for full outer joins if needed)
- Passwords never stored in plaintext
- JWT tokens expire in 24 hours
- API returns appropriate HTTP status codes
- Frontend is fully responsive (desktop primary, mobile-friendly)
- No third-party auth (no Google OAuth)

---

## 6. Out of Scope (v1.0)

- Real-time chat / messaging
- Video sessions
- Payment / billing
- Email notifications
- Mobile native apps
