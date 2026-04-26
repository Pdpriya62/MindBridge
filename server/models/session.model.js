const pool = require('../config/db');

async function getSessionsByPatient(patientId) {
  const [rows] = await pool.query(
    `SELECT s.session_id, a.appointment_date, a.start_time, a.end_time,
            u.full_name AS doctor_name, d.specialization
     FROM sessions s
     LEFT JOIN appointments a ON s.appointment_id = a.appointment_id
     LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
     LEFT JOIN users u ON d.user_id = u.user_id
     WHERE a.patient_id = ?
     ORDER BY a.appointment_date DESC`,
    [patientId]
  );
  return rows;
}

async function getSessionByAppointmentId(appointmentId) {
  const [rows] = await pool.query(
    'SELECT session_id, appointment_id, doctor_notes, created_at FROM sessions WHERE appointment_id = ?',
    [appointmentId]
  );
  return rows[0];
}

module.exports = { getSessionsByPatient, getSessionByAppointmentId };