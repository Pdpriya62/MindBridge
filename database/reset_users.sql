USE mindbridge_db;

SET FOREIGN_KEY_CHECKS = 0;

DELETE FROM mood_log_tags;
DELETE FROM mood_tags;
DELETE FROM mood_logs;
DELETE FROM journal_entries;
DELETE FROM sessions;
DELETE FROM appointments;
DELETE FROM doctor_availability;
DELETE FROM patients;
DELETE FROM doctors;
DELETE FROM users;

INSERT INTO users (email, password, role, full_name, phone) VALUES
('admin@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'admin', 'Admin User', '9000000000'),
('dr.arjun@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Arjun Sharma', '9111111111'),
('dr.priya@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Priya Nair', '9222222222'),
('patient.ravi@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'patient', 'Ravi Kumar', '9333333333'),
('patient.ananya@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvuO5K7F.2K3J4H5G6F7E8D9C0B1A2', 'patient', 'Ananya Reddy', '9444444444');

-- Get auto-assigned user_ids and use them
INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Cognitive Behavioural Therapy', 'Dr. Arjun Sharma has 10+ years experience in CBT and anxiety management.', 1 
FROM users WHERE email = 'dr.arjun@mindbridge.com';

INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Family & Relationship Therapy', 'Dr. Priya Nair specializes in relationship counselling and trauma recovery.', 1 
FROM users WHERE email = 'dr.priya@mindbridge.com';

INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1995-06-15', 'male' FROM users WHERE email = 'patient.ravi@gmail.com';

INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1998-11-22', 'female' FROM users WHERE email = 'patient.ananya@gmail.com';

SET FOREIGN_KEY_CHECKS = 1;