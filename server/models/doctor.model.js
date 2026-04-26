const pool = require('../config/db');

async function getDoctorIdByUserId(userId) {
  const [rows] = await pool.query('SELECT doctor_id FROM doctors WHERE user_id = ?', [userId]);
  return rows[0]?.doctor_id;
}

async function getDoctorAvailability(doctorId) {
  const [rows] = await pool.query(
    `SELECT availability_id, day_of_week, start_time, end_time
     FROM doctor_availability
     WHERE doctor_id = ?
     ORDER BY FIELD(day_of_week, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), start_time`,
    [doctorId]
  );
  return rows;
}

async function addAvailabilitySlot(doctorId, dayOfWeek, startTime, endTime) {
  const [result] = await pool.query(
    'INSERT INTO doctor_availability (doctor_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)',
    [doctorId, dayOfWeek, startTime, endTime]
  );
  return result.insertId;
}

async function deleteAvailabilitySlot(availabilityId, doctorId) {
  const [result] = await pool.query(
    'DELETE FROM doctor_availability WHERE availability_id = ? AND doctor_id = ?',
    [availabilityId, doctorId]
  );
  return result.affectedRows > 0;
}

async function getDoctorAppointments(doctorId) {
  const [rows] = await pool.query(
    `SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time, a.status,
            u.full_name AS patient_name, p.gender
     FROM appointments a
     LEFT JOIN patients p ON a.patient_id = p.patient_id
     LEFT JOIN users u ON p.user_id = u.user_id
     WHERE a.doctor_id = ?
     ORDER BY a.appointment_date DESC, a.start_time ASC`,
    [doctorId]
  );
  return rows;
}

async function updateAppointmentStatus(appointmentId, doctorId, status) {
  const [result] = await pool.query(
    'UPDATE appointments SET status = ? WHERE appointment_id = ? AND doctor_id = ?',
    [status, appointmentId, doctorId]
  );
  return result.affectedRows > 0;
}

async function createSession(appointmentId) {
  const [result] = await pool.query(
    'INSERT INTO sessions (appointment_id, doctor_notes) VALUES (?, NULL)',
    [appointmentId]
  );
  return result.insertId;
}

async function getDoctorSessions(doctorId) {
  const [rows] = await pool.query(
    `SELECT s.session_id, s.doctor_notes, a.appointment_date, a.start_time, a.end_time,
            u.full_name AS patient_name
     FROM sessions s
     LEFT JOIN appointments a ON s.appointment_id = a.appointment_id
     LEFT JOIN patients p ON a.patient_id = p.patient_id
     LEFT JOIN users u ON p.user_id = u.user_id
     WHERE a.doctor_id = ?
     ORDER BY a.appointment_date DESC`,
    [doctorId]
  );
  return rows;
}

async function updateSessionNotes(appointmentId, doctorNotes) {
  const [result] = await pool.query(
    'UPDATE sessions SET doctor_notes = ? WHERE appointment_id = ?',
    [doctorNotes, appointmentId]
  );
  return result.affectedRows > 0;
}

async function getDoctorPatients(doctorId) {
  const [rows] = await pool.query(
    `SELECT DISTINCT p.patient_id, u.full_name, u.email, p.gender
     FROM appointments a
     LEFT JOIN patients p ON a.patient_id = p.patient_id
     LEFT JOIN users u ON p.user_id = u.user_id
     WHERE a.doctor_id = ?`,
    [doctorId]
  );
  return rows;
}

async function getPatientMoodHistory(patientId) {
  const [rows] = await pool.query(
    `SELECT mood_id, mood_category, intensity, logged_at
     FROM mood_logs
     WHERE patient_id = ?
     ORDER BY logged_at DESC
     LIMIT 50`,
    [patientId]
  );
  return rows;
}

module.exports = {
  getDoctorIdByUserId,
  getDoctorAvailability,
  addAvailabilitySlot,
  deleteAvailabilitySlot,
  getDoctorAppointments,
  updateAppointmentStatus,
  createSession,
  getDoctorSessions,
  updateSessionNotes,
  getDoctorPatients,
  getPatientMoodHistory
};