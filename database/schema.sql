-- MindBridge Database Schema
-- MySQL 8.x compatible
-- Run: mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS mindbridge_db;
USE mindbridge_db;

-- ─────────────────────────────────────────
-- USERS (base table for all roles)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  user_id     INT AUTO_INCREMENT PRIMARY KEY,
  email       VARCHAR(255) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  role        ENUM('patient', 'doctor', 'admin') NOT NULL,
  full_name   VARCHAR(150) NOT NULL,
  phone       VARCHAR(20),
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_active   TINYINT(1) DEFAULT 1
);

-- ─────────────────────────────────────────
-- DOCTORS (extended profile)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS doctors (
  doctor_id       INT AUTO_INCREMENT PRIMARY KEY,
  user_id         INT NOT NULL UNIQUE,
  specialization  VARCHAR(100),
  bio             TEXT,
  approved        TINYINT(1) DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- PATIENTS (extended profile)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS patients (
  patient_id    INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NOT NULL UNIQUE,
  date_of_birth DATE,
  gender        ENUM('male', 'female', 'other'),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- DOCTOR WEEKLY AVAILABILITY
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS doctor_availability (
  availability_id  INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id        INT NOT NULL,
  day_of_week      ENUM('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday') NOT NULL,
  start_time       TIME NOT NULL,
  end_time         TIME NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- APPOINTMENTS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS appointments (
  appointment_id   INT AUTO_INCREMENT PRIMARY KEY,
  patient_id       INT NOT NULL,
  doctor_id        INT NOT NULL,
  appointment_date DATE NOT NULL,
  start_time       TIME NOT NULL,
  end_time         TIME NOT NULL,
  status           ENUM('upcoming', 'completed', 'cancelled', 'no_show') DEFAULT 'upcoming',
  created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- SESSIONS (created when appointment completed)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sessions (
  session_id      INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id  INT NOT NULL UNIQUE,
  doctor_notes    TEXT,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- MOOD LOGS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS mood_logs (
  mood_id        INT AUTO_INCREMENT PRIMARY KEY,
  patient_id     INT NOT NULL,
  mood_category  ENUM('Happy', 'Sad', 'Anxious', 'Calm', 'Angry', 'Neutral') NOT NULL,
  intensity      TINYINT NOT NULL,
  notes          TEXT,
  logged_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_intensity CHECK (intensity BETWEEN 1 AND 10),
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- MOOD TAGS (patient-defined labels)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS mood_tags (
  tag_id      INT AUTO_INCREMENT PRIMARY KEY,
  patient_id  INT NOT NULL,
  tag_name    VARCHAR(50) NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- MOOD LOG ↔ TAGS (many-to-many junction)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS mood_log_tags (
  mood_id  INT NOT NULL,
  tag_id   INT NOT NULL,
  PRIMARY KEY (mood_id, tag_id),
  FOREIGN KEY (mood_id) REFERENCES mood_logs(mood_id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES mood_tags(tag_id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────
-- JOURNAL ENTRIES (private to patient)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS journal_entries (
  entry_id    INT AUTO_INCREMENT PRIMARY KEY,
  patient_id  INT NOT NULL,
  title       VARCHAR(200),
  body        TEXT NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);
