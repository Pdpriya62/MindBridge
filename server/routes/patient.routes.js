const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const patientController = require('../controllers/patient.controller');

router.get('/dashboard', verifyToken, requireRole('patient'), patientController.getDashboard);
router.get('/appointments', verifyToken, requireRole('patient'), patientController.getAppointments);
router.post('/appointments', verifyToken, requireRole('patient'), patientController.bookAppointment);
router.delete('/appointments/:id', verifyToken, requireRole('patient'), patientController.cancelAppointment);
router.get('/sessions', verifyToken, requireRole('patient'), patientController.getSessions);

module.exports = router;