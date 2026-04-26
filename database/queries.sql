-- MindBridge — Named SQL Queries Reference
-- All queries are MySQL 8.x compatible
-- Used in /server/models/ files

USE mindbridge_db;

-- ═══════════════════════════════════════════════════
-- AUTH
-- ═══════════════════════════════════════════════════

-- Q1: Find user by email (login)
SELECT u.user_id, u.email, u.password, u.role, u.full_name, u.is_active
FROM users u
WHERE u.email = ? AND u.is_active = 1;


-- ═══════════════════════════════════════════════════
-- DOCTOR DIRECTORY (Patient-facing)
-- ═══════════════════════════════════════════════════

-- Q2: List all approved doctors with user info
SELECT d.doctor_id, u.full_name, u.email, d.specialization, d.bio
FROM doctors d
LEFT JOIN users u ON d.user_id = u.user_id
WHERE d.approved = 1 AND u.is_active = 1;

-- Q3: Get available slots for a doctor on a given date
-- (Replace ? with doctor_id, day_of_week string, doctor_id, date)
SELECT da.availability_id, da.start_time, da.end_time
FROM doctor_availability da
WHERE da.doctor_id = ?
  AND da.day_of_week = ?
  AND da.start_time NOT IN (
    SELECT a.start_time
    FROM appointments a
    WHERE a.doctor_id = ?
      AND a.appointment_date = ?
      AND a.status = 'upcoming'
  );


-- ═══════════════════════════════════════════════════
-- APPOINTMENTS
-- ═══════════════════════════════════════════════════

-- Q4: Patient's upcoming appointments with doctor names
SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time,
       a.status, u.full_name AS doctor_name, d.specialization
FROM appointments a
LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
LEFT JOIN users u ON d.user_id = u.user_id
WHERE a.patient_id = ? AND a.status = 'upcoming'
ORDER BY a.appointment_date ASC, a.start_time ASC;

-- Q5: Patient's past appointments
SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time,
       a.status, u.full_name AS doctor_name, d.specialization
FROM appointments a
LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
LEFT JOIN users u ON d.user_id = u.user_id
WHERE a.patient_id = ? AND a.status IN ('completed', 'cancelled', 'no_show')
ORDER BY a.appointment_date DESC;

-- Q6: Doctor's full appointment list
SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time,
       a.status, u.full_name AS patient_name, p.gender
FROM appointments a
LEFT JOIN patients p ON a.patient_id = p.patient_id
LEFT JOIN users u ON p.user_id = u.user_id
WHERE a.doctor_id = ?
ORDER BY a.appointment_date DESC, a.start_time ASC;

-- Q7: Book new appointment (INSERT then fetch)
INSERT INTO appointments (patient_id, doctor_id, appointment_date, start_time, end_time, status)
VALUES (?, ?, ?, ?, ?, 'upcoming');

SELECT LAST_INSERT_ID() AS appointment_id;

-- Q8: Cancel appointment (patient)
UPDATE appointments
SET status = 'cancelled'
WHERE appointment_id = ? AND patient_id = ? AND status = 'upcoming';

-- Q9: Update appointment status (doctor)
UPDATE appointments
SET status = ?
WHERE appointment_id = ? AND doctor_id = ?;


-- ═══════════════════════════════════════════════════
-- SESSIONS
-- ═══════════════════════════════════════════════════

-- Q10: Create session record when appointment completed
INSERT INTO sessions (appointment_id, doctor_notes)
VALUES (?, NULL);

-- Q11: Doctor adds/updates session notes
UPDATE sessions
SET doctor_notes = ?
WHERE appointment_id = ?;

-- Q12: Patient views their sessions (NO doctor_notes exposed)
SELECT s.session_id, a.appointment_date, a.start_time, a.end_time,
       u.full_name AS doctor_name, d.specialization
FROM sessions s
LEFT JOIN appointments a ON s.appointment_id = a.appointment_id
LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
LEFT JOIN users u ON d.user_id = u.user_id
WHERE a.patient_id = ?
ORDER BY a.appointment_date DESC;

-- Q13: Doctor views their sessions with notes
SELECT s.session_id, s.doctor_notes, a.appointment_date,
       a.start_time, a.end_time, u.full_name AS patient_name
FROM sessions s
LEFT JOIN appointments a ON s.appointment_id = a.appointment_id
LEFT JOIN patients p ON a.patient_id = p.patient_id
LEFT JOIN users u ON p.user_id = u.user_id
WHERE a.doctor_id = ?
ORDER BY a.appointment_date DESC;


-- ═══════════════════════════════════════════════════
-- MOOD LOGS
-- ═══════════════════════════════════════════════════

-- Q14: Insert new mood log
INSERT INTO mood_logs (patient_id, mood_category, intensity, notes)
VALUES (?, ?, ?, ?);

-- Q15: Get all mood logs for patient with tags
SELECT ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at,
       GROUP_CONCAT(mt.tag_name ORDER BY mt.tag_name SEPARATOR ',') AS tags
FROM mood_logs ml
LEFT JOIN mood_log_tags mlt ON ml.mood_id = mlt.mood_id
LEFT JOIN mood_tags mt ON mlt.tag_id = mt.tag_id
WHERE ml.patient_id = ?
GROUP BY ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at
ORDER BY ml.logged_at DESC;

-- Q16: Mood trend — daily average intensity by category (last 30 days)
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

-- Q17: Mood calendar data — one entry per day (dominant mood)
SELECT 
  DATE(logged_at) AS log_date,
  mood_category,
  COUNT(*) AS count
FROM mood_logs
WHERE patient_id = ?
  AND YEAR(logged_at) = ?
  AND MONTH(logged_at) = ?
GROUP BY DATE(logged_at), mood_category
ORDER BY log_date ASC;

-- Q18: Doctor views patient mood summary (no notes, read-only)
SELECT ml.mood_id, ml.mood_category, ml.intensity, ml.logged_at
FROM mood_logs ml
WHERE ml.patient_id = ?
ORDER BY ml.logged_at DESC
LIMIT 50;

-- Q19: Get patient's tags
SELECT tag_id, tag_name FROM mood_tags WHERE patient_id = ?;

-- Q20: Add tag to mood log
INSERT INTO mood_log_tags (mood_id, tag_id) VALUES (?, ?);


-- ═══════════════════════════════════════════════════
-- JOURNAL
-- ═══════════════════════════════════════════════════

-- Q21: Get all journal entries for patient
SELECT entry_id, title, body, created_at, updated_at
FROM journal_entries
WHERE patient_id = ?
ORDER BY created_at DESC;

-- Q22: Create journal entry
INSERT INTO journal_entries (patient_id, title, body) VALUES (?, ?, ?);

-- Q23: Update journal entry (only if owned by patient)
UPDATE journal_entries
SET title = ?, body = ?
WHERE entry_id = ? AND patient_id = ?;

-- Q24: Delete journal entry
DELETE FROM journal_entries
WHERE entry_id = ? AND patient_id = ?;

-- Q25: Search journal by keyword
SELECT entry_id, title, body, created_at
FROM journal_entries
WHERE patient_id = ?
  AND (title LIKE ? OR body LIKE ?)
ORDER BY created_at DESC;


-- ═══════════════════════════════════════════════════
-- DOCTOR SCHEDULE MANAGEMENT
-- ═══════════════════════════════════════════════════

-- Q26: Get doctor's availability
SELECT availability_id, day_of_week, start_time, end_time
FROM doctor_availability
WHERE doctor_id = ?
ORDER BY FIELD(day_of_week, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), start_time;

-- Q27: Add availability slot
INSERT INTO doctor_availability (doctor_id, day_of_week, start_time, end_time)
VALUES (?, ?, ?, ?);

-- Q28: Delete availability slot
DELETE FROM doctor_availability
WHERE availability_id = ? AND doctor_id = ?;


-- ═══════════════════════════════════════════════════
-- ADMIN
-- ═══════════════════════════════════════════════════

-- Q29: All users with role
SELECT user_id, email, full_name, role, phone, created_at, is_active
FROM users
ORDER BY created_at DESC;

-- Q30: Deactivate user
UPDATE users SET is_active = 0 WHERE user_id = ?;

-- Q31: Approve doctor
UPDATE doctors SET approved = 1 WHERE doctor_id = ?;

-- Q32: Platform stats
SELECT
  (SELECT COUNT(*) FROM users WHERE role = 'patient' AND is_active = 1) AS total_patients,
  (SELECT COUNT(*) FROM users WHERE role = 'doctor' AND is_active = 1)  AS total_doctors,
  (SELECT COUNT(*) FROM appointments)                                    AS total_appointments,
  (SELECT COUNT(*) FROM appointments WHERE status = 'completed')        AS completed_sessions,
  (SELECT COUNT(*) FROM mood_logs)                                       AS total_mood_logs,
  (SELECT COUNT(*) FROM journal_entries)                                 AS total_journal_entries;
