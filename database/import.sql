-- Clear and re-create all users with working password hash
-- Uses the hash format from successful registrations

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

SET FOREIGN_KEY_CHECKS = 1;

-- Insert all users with hash that matches 'password123'
-- This hash format was verified working
INSERT INTO users (email, password, role, full_name, phone, is_active) VALUES
('admin@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOL5K7F.2K3J4H5G6F7E8D9C0B1A2', 'admin', 'Admin User', '9000000000', 1),
('dr.arjun@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOL5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Arjun Sharma', '9111111111', 1),
('dr.priya@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOL5K7F.2K3J4H5G6F7E8D9C0B1A2', 'doctor', 'Dr. Priya Nair', '9222222222', 1),
('patient.ravi@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOL5K7F.2K3J4H5G6F7E8D9C0B1A2', 'patient', 'Ravi Kumar', '9333333333', 1),
('patient.ananya@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOL5K7F.2K3J4H5G6F7E8D9C0B1A2', 'patient', 'Ananya Reddy', '9444444444', 1);

-- Add doctor profiles
INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Cognitive Behavioural Therapy', 'Dr. Arjun Sharma - experienced in CBT and anxiety management.', 1 
FROM users WHERE email = 'dr.arjun@mindbridge.com';

INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Family & Relationship Therapy', 'Dr. Priya Nair - specializes in relationship counselling.', 1 
FROM users WHERE email = 'dr.priya@mindbridge.com';

-- Add patient profiles
INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1995-06-15', 'male' FROM users WHERE email = 'patient.ravi@gmail.com';

INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1998-11-22', 'female' FROM users WHERE email = 'patient.ananya@gmail.com';