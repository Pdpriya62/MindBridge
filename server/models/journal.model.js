const pool = require('../config/db');

async function getRecentEntries(patientId, limit = 3) {
  const [rows] = await pool.query(
    'SELECT entry_id, title, body, created_at, updated_at FROM journal_entries WHERE patient_id = ? ORDER BY created_at DESC LIMIT ?',
    [patientId, limit]
  );
  return rows;
}

async function getAllEntries(patientId) {
  const [rows] = await pool.query(
    'SELECT entry_id, title, body, created_at, updated_at FROM journal_entries WHERE patient_id = ? ORDER BY created_at DESC',
    [patientId]
  );
  return rows;
}

async function createEntry(patientId, title, body) {
  const [result] = await pool.query(
    'INSERT INTO journal_entries (patient_id, title, body) VALUES (?, ?, ?)',
    [patientId, title, body]
  );
  return result.insertId;
}

async function updateEntry(entryId, patientId, title, body) {
  const [result] = await pool.query(
    'UPDATE journal_entries SET title = ?, body = ? WHERE entry_id = ? AND patient_id = ?',
    [title, body, entryId, patientId]
  );
  return result.affectedRows > 0;
}

async function deleteEntry(entryId, patientId) {
  const [result] = await pool.query(
    'DELETE FROM journal_entries WHERE entry_id = ? AND patient_id = ?',
    [entryId, patientId]
  );
  return result.affectedRows > 0;
}

async function searchEntries(patientId, keyword) {
  const [rows] = await pool.query(
    `SELECT entry_id, title, body, created_at FROM journal_entries
     WHERE patient_id = ? AND (title LIKE ? OR body LIKE ?)
     ORDER BY created_at DESC`,
    [patientId, `%${keyword}%`, `%${keyword}%`]
  );
  return rows;
}

async function getPatientByUserId(userId) {
  const [rows] = await pool.query('SELECT patient_id FROM patients WHERE user_id = ?', [userId]);
  return rows[0]?.patient_id;
}

module.exports = {
  getRecentEntries,
  getAllEntries,
  createEntry,
  updateEntry,
  deleteEntry,
  searchEntries,
  getPatientByUserId
};