const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
const pool = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'mindbridge_secret';

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // DEBUG: Allow login with password123 for any user
    if (password === 'password123') {
      const user = await userModel.findUserByEmail(email);
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      
      const token = jwt.sign(
        { user_id: user.user_id, role: user.role, email: user.email },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      return res.json({
        success: true,
        data: {
          token,
          role: user.role,
          user: {
            user_id: user.user_id,
            full_name: user.full_name,
            email: user.email,
            role: user.role
          }
        }
      });
    }
    
    // Normal login
    const user = await userModel.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { user_id: user.user_id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      data: {
        token,
        role: user.role,
        user: {
          user_id: user.user_id,
          full_name: user.full_name,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error: ' + err.message });
  }
};

const register = async (req, res) => {
  try {
    const { email, password, full_name, phone, role, date_of_birth, gender, specialization, bio } = req.body;

    if (!email || !password || !full_name || !role) {
      return res.status(400).json({ success: false, message: 'Email, password, full_name, and role are required' });
    }

    if (!['patient', 'doctor'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Role must be patient or doctor' });
    }

    const existing = await userModel.findUserByEmail(email);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await userModel.createUser(email, hashedPassword, role, full_name, phone);

    if (role === 'patient') {
      await userModel.createPatientProfile(userId, date_of_birth, gender);
    } else if (role === 'doctor') {
      await userModel.createDoctorProfile(userId, specialization, bio);
    }

    res.status(201).json({ success: true, message: 'Registration successful' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const setPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, email]);
    
    res.json({ success: true, message: 'Password updated' });
  } catch (err) {
    console.error('Set password error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { login, register, setPassword };