-- MindBridge Seed Data
-- Run AFTER schema.sql
-- mysql -u root -p mindbridge_db < seed.sql
-- Password: password123

USE mindbridge_db;

-- ─────────────────────────────────────────
-- USERS
-- ─────────────────────────────────────────
INSERT INTO users (email, password, role, full_name, phone) VALUES
('admin@mindbridge.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu', 'admin',   'Admin User',        '9000000000'),
('dr.arjun@mindbridge.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu', 'doctor', 'Dr. Arjun Sharma',  '9111111111'),
('dr.priya@mindbridge.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu', 'doctor', 'Dr. Priya Nair',    '9222222222'),
('patient.ravi@gmail.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu', 'patient','Ravi Kumar',        '9333333333'),
('patient.ananya@gmail.com','$2a$10$N9qo8uLOickgx2ZMRZoMye8JFhdYUV5NK3Op3aWvNJoQVNCKxQqqu','patient','Ananya Reddy',       '9444444444');

-- ─────────────────────────────────────────
-- DOCTORS
-- ─────────────────────────────────────────
INSERT INTO doctors (user_id, specialization, bio, approved) VALUES
(2, 'Cognitive Behavioural Therapy', 'Dr. Arjun Sharma has 10+ years of experience in CBT and anxiety management.', 1),
(3, 'Family & Relationship Therapy',  'Dr. Priya Nair specializes in relationship counselling and trauma recovery.',   1);

-- ─────────────────────────────────────────
-- PATIENTS
-- ─────────────────────────────────────────
INSERT INTO patients (user_id, date_of_birth, gender) VALUES
(4, '1995-06-15', 'male'),
(5, '1998-11-22', 'female');

-- ─────────────────────────────────────────
-- DOCTOR AVAILABILITY
-- ─────────────────────────────────────────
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

-- ─────────────────────────────────────────
-- APPOINTMENTS
-- ─────────────────────────────────────────
INSERT INTO appointments (patient_id, doctor_id, appointment_date, start_time, end_time, status) VALUES
(1, 1, '2025-01-10', '09:00:00', '09:50:00', 'completed'),
(1, 1, '2025-01-24', '10:00:00', '10:50:00', 'completed'),
(1, 2, '2025-02-04', '10:00:00', '10:50:00', 'completed'),
(2, 2, '2025-01-14', '11:00:00', '11:50:00', 'completed'),
(2, 1, '2025-02-05', '14:00:00', '14:50:00', 'upcoming'),
(1, 1, '2025-02-12', '09:00:00', '09:50:00', 'upcoming');

-- ─────────────────────────────────────────
-- SESSIONS (only for completed appointments)
-- ─────────────────────────────────────────
INSERT INTO sessions (appointment_id, doctor_notes) VALUES
(1, 'Ravi presented with moderate anxiety. Introduced breathing techniques. Progress positive.'),
(2, 'Follow-up on breathing exercises. Patient reports 40% improvement. Assigned thought journal.'),
(3, 'Initial session. Patient exploring trust issues. Recommended family communication exercise.'),
(4, 'Ananya discussed recurring stress at work. Cognitive reframing introduced.');

-- ─────────────────────────────────────────
-- MOOD LOGS
-- ─────────────────────────────────────────
INSERT INTO mood_logs (patient_id, mood_category, intensity, notes, logged_at) VALUES
(1, 'Anxious', 7, 'Feeling overwhelmed before work.',         '2025-01-08 08:30:00'),
(1, 'Calm',    5, 'Breathing exercises helped a little.',     '2025-01-10 20:00:00'),
(1, 'Happy',   6, 'Good session today.',                      '2025-01-10 21:00:00'),
(1, 'Anxious', 6, 'Stressful meeting at work.',               '2025-01-15 18:00:00'),
(1, 'Calm',    7, 'Journaling helped me process thoughts.',   '2025-01-20 22:00:00'),
(1, 'Happy',   8, 'Productive day. Feeling accomplished.',    '2025-01-25 21:00:00'),
(2, 'Sad',     6, 'Feeling disconnected from family.',        '2025-01-12 19:00:00'),
(2, 'Anxious', 8, 'Big presentation tomorrow.',               '2025-01-13 23:00:00'),
(2, 'Calm',    6, 'Session with Dr. Priya was very helpful.', '2025-01-14 21:00:00'),
(2, 'Happy',   7, 'Weekend with family was restorative.',     '2025-01-18 20:00:00');

-- ─────────────────────────────────────────
-- MOOD TAGS
-- ─────────────────────────────────────────
INSERT INTO mood_tags (patient_id, tag_name) VALUES
(1, 'work'),
(1, 'therapy'),
(1, 'sleep'),
(2, 'family'),
(2, 'work'),
(2, 'therapy');

-- ─────────────────────────────────────────
-- MOOD LOG TAGS
-- ─────────────────────────────────────────
INSERT INTO mood_log_tags (mood_id, tag_id) VALUES
(1, 1), -- ravi anxious -> work
(3, 2), -- ravi happy   -> therapy
(4, 1), -- ravi anxious -> work
(5, 3), -- ravi calm    -> sleep
(7, 4), -- ananya sad   -> family
(8, 5), -- ananya anxious -> work
(9, 6), -- ananya calm  -> therapy
(10,4); -- ananya happy -> family

-- ─────────────────────────────────────────
-- JOURNAL ENTRIES
-- ─────────────────────────────────────────
INSERT INTO journal_entries (patient_id, title, body, created_at) VALUES
(1, 'First entry', 'Today I decided to start tracking my thoughts. The anxiety has been building up lately and I think writing might help.', '2025-01-07 21:00:00'),
(1, 'After session', 'The breathing exercise Dr. Arjun taught me today actually worked during the commute. Small win.', '2025-01-10 22:00:00'),
(2, 'Why I am here', 'I kept pushing off getting help but the stress has been affecting my relationships. Starting this journey today.', '2025-01-11 20:00:00'),
(2, 'Good day', 'Talked to my sister after weeks. It felt nice. Maybe things are getting better slowly.', '2025-01-18 21:00:00');
