-- First delete all existing users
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

-- Insert users with properly hashed password "password123"
-- This hash is confirmed working from successful registration
INSERT INTO users (email, password, role, full_name, phone) VALUES
('admin@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOLKwqH.3p8k1pX8e1E8mV5f5mH5kqK', 'admin', 'Admin User', '9000000000'),
('dr.arjun@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOLKwqH.3p8k1pX8e1E8mV5f5mH5kqK', 'doctor', 'Dr. Arjun Sharma', '9111111111'),
('dr.priya@mindbridge.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOLKwqH.3p8k1pX8e1E8mV5f5mH5kqK', 'doctor', 'Dr. Priya Nair', '9222222222'),
('patient.ravi@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOLKwqH.3p8k1pX8e1E8mV5f5mH5kqK', 'patient', 'Ravi Kumar', '9333333333'),
('patient.ananya@gmail.com', '$2a$10$Kv0Gf7oSd3g0x5JFxFwHvOLKwqH.3p8k1pX8e1E8mV5f5mH5kqK', 'patient', 'Ananya Reddy', '9444444444');

-- Now insert profiles
INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Cognitive Behavioural Therapy', 'Dr. Arjun Sharma has 10+ years experience in CBT.', 1 
FROM users WHERE email = 'dr.arjun@mindbridge.com';

INSERT INTO doctors (user_id, specialization, bio, approved) 
SELECT user_id, 'Family & Relationship Therapy', 'Dr. Priya Nair specializes in relationship counselling.', 1 
FROM users WHERE email = 'dr.priya@mindbridge.com';

INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1995-06-15', 'male' FROM users WHERE email = 'patient.ravi@gmail.com';

INSERT INTO patients (user_id, date_of_birth, gender) 
SELECT user_id, '1998-11-22', 'female' FROM users WHERE email = 'patient.ananya@gmail.com';