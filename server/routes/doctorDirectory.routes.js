const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const doctorDirectoryModel = require('../models/doctorDirectory.model');

router.get('/', async (req, res) => {
  try {
    const doctors = await doctorDirectoryModel.getAllDoctors();
    res.json({ success: true, data: doctors });
  } catch (err) {
    console.error('Get doctors error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doctor = await doctorDirectoryModel.getDoctorById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.json({ success: true, data: doctor });
  } catch (err) {
    console.error('Get doctor error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id/schedule', async (req, res) => {
  try {
    const schedule = await doctorDirectoryModel.getDoctorSchedule(req.params.id);
    res.json({ success: true, data: schedule });
  } catch (err) {
    console.error('Get schedule error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id/slots', verifyToken, requireRole('patient'), async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ success: false, message: 'Date query parameter required' });
    }

    const slots = await doctorDirectoryModel.getAvailableSlots(req.params.id, date);
    res.json({ success: true, data: slots });
  } catch (err) {
    console.error('Get slots error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;