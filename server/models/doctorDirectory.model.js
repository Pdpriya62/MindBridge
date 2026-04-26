const pool = require('../config/db');

async function getAllDoctors() {
  const [rows] = await pool.query(
    `SELECT d.doctor_id, u.full_name, u.email, d.specialization, d.bio, d.approved
     FROM doctors d
     LEFT JOIN users u ON d.user_id = u.user_id
     WHERE u.is_active = 1`
  );
  return rows;
}

async function getAvailableSlots(doctorId, date) {
  const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
  
  const [rows] = await pool.query(
    `SELECT da.availability_id, da.start_time, da.end_time
     FROM doctor_availability da
     WHERE da.doctor_id = ?
       AND da.day_of_week = ?
       AND da.start_time NOT IN (
         SELECT a.start_time
         FROM appointments a
         WHERE a.doctor_id = ?
           AND a.appointment_date = ?
           AND a.status = 'upcoming'
       )`,
    [doctorId, dayOfWeek, doctorId, date]
  );
  return rows;
}

async function getDoctorById(doctorId) {
  const [rows] = await pool.query(
    `SELECT d.doctor_id, u.full_name, u.email, d.specialization, d.bio
     FROM doctors d
     LEFT JOIN users u ON d.user_id = u.user_id
     WHERE d.doctor_id = ? AND d.approved = 1`,
    [doctorId]
  );
  return rows[0];
}

async function getDoctorSchedule(doctorId) {
  const [rows] = await pool.query(
    `SELECT availability_id, day_of_week, start_time, end_time
     FROM doctor_availability
     WHERE doctor_id = ?
     ORDER BY FIELD(day_of_week, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), start_time`,
    [doctorId]
  );
  return rows;
}

module.exports = { getAllDoctors, getAvailableSlots, getDoctorById, getDoctorSchedule };