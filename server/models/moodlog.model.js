const pool = require('../config/db');

async function getRecentMoods(patientId, limit = 5) {
  const [rows] = await pool.query(
    `SELECT ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at,
            GROUP_CONCAT(mt.tag_name ORDER BY mt.tag_name SEPARATOR ',') AS tags
     FROM mood_logs ml
     LEFT JOIN mood_log_tags mlt ON ml.mood_id = mlt.mood_id
     LEFT JOIN mood_tags mt ON mlt.tag_id = mt.tag_id
     WHERE ml.patient_id = ?
     GROUP BY ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at
     ORDER BY ml.logged_at DESC
     LIMIT ?`,
    [patientId, limit]
  );
  return rows;
}

async function getAllMoods(patientId) {
  const [rows] = await pool.query(
    `SELECT ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at,
            GROUP_CONCAT(mt.tag_name ORDER BY mt.tag_name SEPARATOR ',') AS tags
     FROM mood_logs ml
     LEFT JOIN mood_log_tags mlt ON ml.mood_id = mlt.mood_id
     LEFT JOIN mood_tags mt ON mlt.tag_id = mt.tag_id
     WHERE ml.patient_id = ?
     GROUP BY ml.mood_id, ml.mood_category, ml.intensity, ml.notes, ml.logged_at
     ORDER BY ml.logged_at DESC`,
    [patientId]
  );
  return rows;
}

async function createMoodLog(patientId, moodCategory, intensity, notes) {
  const [result] = await pool.query(
    'INSERT INTO mood_logs (patient_id, mood_category, intensity, notes) VALUES (?, ?, ?, ?)',
    [patientId, moodCategory, intensity, notes || null]
  );
  return result.insertId;
}

async function getMoodTrends(patientId) {
  const [rows] = await pool.query(
    `SELECT DATE(logged_at) AS log_date, mood_category, AVG(intensity) AS avg_intensity, COUNT(*) AS entry_count
     FROM mood_logs
     WHERE patient_id = ? AND logged_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
     GROUP BY DATE(logged_at), mood_category
     ORDER BY log_date ASC`,
    [patientId]
  );
  return rows;
}

async function addTagToMoodLog(moodId, tagId) {
  await pool.query('INSERT INTO mood_log_tags (mood_id, tag_id) VALUES (?, ?)', [moodId, tagId]);
}

async function getPatientTags(patientId) {
  const [rows] = await pool.query('SELECT tag_id, tag_name FROM mood_tags WHERE patient_id = ?', [patientId]);
  return rows;
}

async function createTag(patientId, tagName) {
  const [result] = await pool.query('INSERT INTO mood_tags (patient_id, tag_name) VALUES (?, ?)', [patientId, tagName]);
  return result.insertId;
}

async function getPatientByUserId(userId) {
  const [rows] = await pool.query('SELECT patient_id FROM patients WHERE user_id = ?', [userId]);
  return rows[0]?.patient_id;
}

module.exports = {
  getRecentMoods,
  getAllMoods,
  createMoodLog,
  getMoodTrends,
  addTagToMoodLog,
  getPatientTags,
  createTag,
  getPatientByUserId
};