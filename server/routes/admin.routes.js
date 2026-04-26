const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const adminModel = require('../models/admin.model');

router.get('/users', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const users = await adminModel.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/users', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const { email, password, full_name, phone, role } = req.body;
    if (!email || !password || !full_name || !role) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await adminModel.createUser(email, hashedPassword, role, full_name, phone);
    res.status(201).json({ success: true, data: { user_id: userId } });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/users/:id', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const { full_name, phone, is_active } = req.body;
    const updated = await adminModel.updateUser(req.params.id, full_name, phone, is_active);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User updated' });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/doctors', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const doctors = await adminModel.getAllDoctors();
    res.json({ success: true, data: doctors });
  } catch (err) {
    console.error('Get doctors error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/doctors/:id/approve', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const approved = await adminModel.approveDoctor(req.params.id);
    if (!approved) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.json({ success: true, message: 'Doctor approved' });
  } catch (err) {
    console.error('Approve doctor error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/doctors/:id', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const { specialization, bio } = req.body;
    const updated = await adminModel.updateDoctor(req.params.id, specialization, bio);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.json({ success: true, message: 'Doctor updated' });
  } catch (err) {
    console.error('Update doctor error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/stats', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    const stats = await adminModel.getStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    console.error('Get stats error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;