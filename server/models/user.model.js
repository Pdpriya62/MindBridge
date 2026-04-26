const pool = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await pool.query(
    'SELECT user_id, email, password, role, full_name, is_active FROM users WHERE email = ? AND is_active = 1',
    [email]
  );
  return rows[0];
}

async function createUser(email, hashedPassword, role, fullName, phone) {
  const [result] = await pool.query(
    'INSERT INTO users (email, password, role, full_name, phone) VALUES (?, ?, ?, ?, ?)',
    [email, hashedPassword, role, fullName, phone || null]
  );
  return result.insertId;
}

async function createPatientProfile(userId, dateOfBirth, gender) {
  const [result] = await pool.query(
    'INSERT INTO patients (user_id, date_of_birth, gender) VALUES (?, ?, ?)',
    [userId, dateOfBirth || null, gender || null]
  );
  return result.insertId;
}

async function createDoctorProfile(userId, specialization, bio) {
  const [result] = await pool.query(
    'INSERT INTO doctors (user_id, specialization, bio, approved) VALUES (?, ?, ?, 0)',
    [userId, specialization || null, bio || null]
  );
  return result.insertId;
}

async function getPatientIdByUserId(userId) {
  const [rows] = await pool.query('SELECT patient_id FROM patients WHERE user_id = ?', [userId]);
  return rows[0]?.patient_id;
}

async function getDoctorIdByUserId(userId) {
  const [rows] = await pool.query('SELECT doctor_id FROM doctors WHERE user_id = ?', [userId]);
  return rows[0]?.doctor_id;
}

module.exports = {
  findUserByEmail,
  createUser,
  createPatientProfile,
  createDoctorProfile,
  getPatientIdByUserId,
  getDoctorIdByUserId
};