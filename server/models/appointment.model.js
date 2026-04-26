const pool = require('../config/db');

async function getUpcomingAppointments(patientId, limit = 10) {
  const [rows] = await pool.query(
    `SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time, a.status,
            u.full_name AS doctor_name, d.specialization
     FROM appointments a
     LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
     LEFT JOIN users u ON d.user_id = u.user_id
     WHERE a.patient_id = ? AND a.status = 'upcoming'
     ORDER BY a.appointment_date ASC, a.start_time ASC
     LIMIT ?`,
    [patientId, limit]
  );
  return rows;
}

async function getPastAppointments(patientId) {
  const [rows] = await pool.query(
    `SELECT a.appointment_id, a.appointment_date, a.start_time, a.end_time, a.status,
            u.full_name AS doctor_name, d.specialization
     FROM appointments a
     LEFT JOIN doctors d ON a.doctor_id = d.doctor_id
     LEFT JOIN users u ON d.user_id = u.user_id
     WHERE a.patient_id = ? AND a.status IN ('completed', 'cancelled', 'no_show')
     ORDER BY a.appointment_date DESC`,
    [patientId]
  );
  return rows;
}

async function bookAppointment(patientId, doctorId, appointmentDate, startTime, endTime) {
  const [result] = await pool.query(
    `INSERT INTO appointments (patient_id, doctor_id, appointment_date, start_time, end_time, status)
     VALUES (?, ?, ?, ?, ?, 'upcoming')`,
    [patientId, doctorId, appointmentDate, startTime, endTime]
  );
  return result.insertId;
}

async function cancelAppointment(appointmentId, patientId) {
  const [result] = await pool.query(
    `UPDATE appointments SET status = 'cancelled'
     WHERE appointment_id = ? AND patient_id = ? AND status = 'upcoming'`,
    [appointmentId, patientId]
  );
  return result.affectedRows > 0;
}

async function getPatientByUserId(userId) {
  const [rows] = await pool.query('SELECT patient_id FROM patients WHERE user_id = ?', [userId]);
  return rows[0]?.patient_id;
}

module.exports = {
  getUpcomingAppointments,
  getPastAppointments,
  bookAppointment,
  cancelAppointment,
  getPatientByUserId
};