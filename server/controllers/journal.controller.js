const journalModel = require('../models/journal.model');

const getEntries = async (req, res) => {
  try {
    const patientId = await journalModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const entries = await journalModel.getAllEntries(patientId);
    res.json({ success: true, data: entries });
  } catch (err) {
    console.error('Get entries error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createEntry = async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!body) {
      return res.status(400).json({ success: false, message: 'Body is required' });
    }

    const patientId = await journalModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const entryId = await journalModel.createEntry(patientId, title || '', body);
    res.status(201).json({ success: true, data: { entry_id: entryId } });
  } catch (err) {
    console.error('Create entry error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateEntry = async (req, res) => {
  try {
    const { title, body } = req.body;
    const patientId = await journalModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const updated = await journalModel.updateEntry(req.params.id, patientId, title || '', body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Entry not found or not owned by you' });
    }

    res.json({ success: true, message: 'Entry updated' });
  } catch (err) {
    console.error('Update entry error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteEntry = async (req, res) => {
  try {
    const patientId = await journalModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const deleted = await journalModel.deleteEntry(req.params.id, patientId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Entry not found or not owned by you' });
    }

    res.json({ success: true, message: 'Entry deleted' });
  } catch (err) {
    console.error('Delete entry error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getEntries, createEntry, updateEntry, deleteEntry };