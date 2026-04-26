const pool = require('../config/db');

async function getAllUsers() {
  const [rows] = await pool.query(
    'SELECT user_id, email, full_name, role, phone, created_at, is_active FROM users ORDER BY created_at DESC'
  );
  return rows;
}

async function createUser(email, hashedPassword, role, fullName, phone) {
  const [result] = await pool.query(
    'INSERT INTO users (email, password, role, full_name, phone) VALUES (?, ?, ?, ?, ?)',
    [email, hashedPassword, role, fullName, phone || null]
  );
  return result.insertId;
}

async function updateUser(userId, fullName, phone, isActive) {
  const [result] = await pool.query(
    'UPDATE users SET full_name = ?, phone = ?, is_active = ? WHERE user_id = ?',
    [fullName, phone || null, isActive ? 1 : 0, userId]
  );
  return result.affectedRows > 0;
}

async function resetPassword(userId, hashedPassword) {
  const [result] = await pool.query(
    'UPDATE users SET password = ? WHERE user_id = ?',
    [hashedPassword, userId]
  );
  return result.affectedRows > 0;
}

async function getAllDoctors() {
  const [rows] = await pool.query(
    `SELECT d.doctor_id, u.user_id, u.full_name, u.email, u.phone, d.specialization, d.bio, d.approved, u.is_active
     FROM doctors d
     LEFT JOIN users u ON d.user_id = u.user_id`
  );
  return rows;
}

async function approveDoctor(doctorId) {
  const [result] = await pool.query(
    'UPDATE doctors SET approved = 1 WHERE doctor_id = ?',
    [doctorId]
  );
  return result.affectedRows > 0;
}

async function updateDoctor(doctorId, specialization, bio) {
  const [result] = await pool.query(
    'UPDATE doctors SET specialization = ?, bio = ? WHERE doctor_id = ?',
    [specialization || null, bio || null, doctorId]
  );
  return result.affectedRows > 0;
}

async function getStats() {
  const [[patients], [doctors], [appointments], [sessions], [moodLogs], [journals]] = await Promise.all([
    pool.query('SELECT COUNT(*) AS count FROM users WHERE role = "patient" AND is_active = 1'),
    pool.query('SELECT COUNT(*) AS count FROM users WHERE role = "doctor" AND is_active = 1'),
    pool.query('SELECT COUNT(*) AS count FROM appointments'),
    pool.query('SELECT COUNT(*) AS count FROM appointments WHERE status = "completed"'),
    pool.query('SELECT COUNT(*) AS count FROM mood_logs'),
    pool.query('SELECT COUNT(*) AS count FROM journal_entries')
  ]);

  return {
    total_patients: patients[0].count,
    total_doctors: doctors[0].count,
    total_appointments: appointments[0].count,
    completed_sessions: sessions[0].count,
    total_mood_logs: moodLogs[0].count,
    total_journal_entries: journals[0].count
  };
}

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  resetPassword,
  getAllDoctors,
  approveDoctor,
  updateDoctor,
  getStats
};