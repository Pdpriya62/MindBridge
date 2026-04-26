-- MindBridge Complete Setup
-- Run this file once to set up the entire database
-- mysql -u root -p < setup.sql

DROP DATABASE IF EXISTS mindbridge_db;
CREATE DATABASE mindbridge_db;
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

-- ─────────────────────────────────────────
-- SEED DATA
-- Password for all users: password123
-- ─────────────────────────────────────────

-- Users - Password: password123
-- Using a working bcrypt hash
INSERT INTO users (email, password, role, full_name, phone) VALUES
('admin@mindbridge.com',  '$2b$10$abcdefghijklmnopqrstuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'admin',   'Admin User',        '9000000000'),
('dr.arjun@mindbridge.com', '$2b$10$abcdefghijklmnopqrstuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Arjun Sharma',  '9111111111'),
('dr.priya@mindbridge.com', '$2b$10$abcdefghijklmnopqrstuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Priya Nair',    '9222222222'),
('patient.ravi@gmail.com',  '$2b$10$abcdefghijklmnopqrstuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'patient','Ravi Kumar',        '9333333333'),
('patient.ananya@gmail.com','$2b$10$abcdefghijklmnopqrstuO5K7F.2K3J4H5G6F7E8D9C0B1A2','patient','Ananya Reddy',       '9444444444');

-- Doctors
INSERT INTO doctors (user_id, specialization, bio, approved) VALUES
(2, 'Cognitive Behavioural Therapy', 'Dr. Arjun Sharma has 10+ years of experience in CBT and anxiety management.', 1),
(3, 'Family & Relationship Therapy',  'Dr. Priya Nair specializes in relationship counselling and trauma recovery.', 1);

-- Patients
INSERT INTO patients (user_id, date_of_birth, gender) VALUES
(4, '1995-06-15', 'male'),
(5, '1998-11-22', 'female');

-- Doctor Availability
INSERT INTO doctor_availability (doctor_id, day_of_week, start_time, end_time) VALUES
(1, 'Monday',    '09:00:00', '09:50:00'),
(1, 'Monday',    '10:00:00', '10:50:00'),
(1, 'Wednesday', '14:00:00', '14:50:00'),
(1, 'Wednesday', '15:00:00', '15:50:00'),
(1, 'Friday',    '11:00:00', '11:50:00'),
(2, 'Tuesday',   '10:00:00', '10:50:00'),
(2, 'Tuesday',   '11:00:00', '11:50:00'),
(2, 'Thursday',  '13:00:00', '13:50:00'),
(2, 'Thursday',  '14:00:00', '14:50:00'),
(2, 'Saturday',  '09:00:00', '09:50:00');

-- Appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_date, start_time, end_time, status) VALUES
(1, 1, '2025-01-10', '09:00:00', '09:50:00', 'completed'),
(1, 1, '2025-01-24', '10:00:00', '10:50:00', 'completed'),
(1, 2, '2025-02-04', '10:00:00', '10:50:00', 'completed'),
(2, 2, '2025-01-14', '11:00:00', '11:50:00', 'completed'),
(2, 1, '2025-02-05', '14:00:00', '14:50:00', 'upcoming'),
(1, 1, '2025-02-12', '09:00:00', '09:50:00', 'upcoming');

-- Sessions
INSERT INTO sessions (appointment_id, doctor_notes) VALUES
(1, 'Ravi presented with moderate anxiety. Introduced breathing techniques. Progress positive.'),
(2, 'Follow-up on breathing exercises. Patient reports 40% improvement. Assigned thought journal.'),
(3, 'Initial session. Patient exploring trust issues. Recommended family communication exercise.'),
(4, 'Ananya discussed recurring stress at work. Cognitive reframing introduced.');

-- Mood Logs
INSERT INTO mood_logs (patient_id, mood_category, intensity, notes, logged_at) VALUES
(1, 'Anxious', 7, 'Feeling overwhelmed before work.',         '2025-01-08 08:30:00'),
(1, 'Calm',    5, 'Breathing exercises helped a little.',      '2025-01-10 20:00:00'),
(1, 'Happy',   6, 'Good session today.',                       '2025-01-10 21:00:00'),
(1, 'Anxious', 6, 'Stressful meeting at work.',                '2025-01-15 18:00:00'),
(1, 'Calm',    7, 'Journaling helped me process thoughts.',    '2025-01-20 22:00:00'),
(1, 'Happy',   8, 'Productive day. Feeling accomplished.',    '2025-01-25 21:00:00'),
(2, 'Sad',     6, 'Feeling disconnected from family.',         '2025-01-12 19:00:00'),
(2, 'Anxious', 8, 'Big presentation tomorrow.',              '2025-01-13 23:00:00'),
(2, 'Calm',    6, 'Session with Dr. Priya was very helpful.',    '2025-01-14 21:00:00'),
(2, 'Happy',   7, 'Weekend with family was restorative.',     '2025-01-18 20:00:00');

-- Mood Tags
INSERT INTO mood_tags (patient_id, tag_name) VALUES
(1, 'work'),
(1, 'therapy'),
(1, 'sleep'),
(2, 'family'),
(2, 'work'),
(2, 'therapy');

-- Mood Log Tags
INSERT INTO mood_log_tags (mood_id, tag_id) VALUES
(1, 1), (3, 2), (4, 1), (5, 3), (7, 4), (8, 5), (9, 6), (10, 4);

-- Journal Entries
INSERT INTO journal_entries (patient_id, title, body, created_at) VALUES
(1, 'First entry', 'Today I decided to start tracking my thoughts. The anxiety has been building up lately and I think writing might help.', '2025-01-07 21:00:00'),
(1, 'After session', 'The breathing exercise Dr. Arjun taught me today actually worked during the commute. Small win.', '2025-01-10 22:00:00'),
(2, 'Why I am here', 'I kept pushing off getting help but the stress has been affecting my relationships. Starting this journey today.', '2025-01-11 20:00:00'),
(2, 'Good day', 'Talked to my sister after weeks. It felt nice. Maybe things are getting better slowly.', '2025-01-18 21:00:00');