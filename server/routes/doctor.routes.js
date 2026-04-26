const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const doctorController = require('../controllers/doctor.controller');

router.get('/dashboard', verifyToken, requireRole('doctor'), doctorController.getDashboard);

router.get('/appointments', verifyToken, requireRole('doctor'), doctorController.getAppointments);

router.put('/appointments/:id/status', verifyToken, requireRole('doctor'), doctorController.updateAppointmentStatus);

router.get('/patients', verifyToken, requireRole('doctor'), doctorController.getPatients);

router.get('/patients/:id/mood', verifyToken, requireRole('doctor'), doctorController.getPatientMood);

router.get('/schedule', verifyToken, requireRole('doctor'), doctorController.getSchedule);

router.post('/schedule', verifyToken, requireRole('doctor'), doctorController.addSchedule);

router.delete('/schedule/:id', verifyToken, requireRole('doctor'), doctorController.deleteSchedule);

router.get('/sessions', verifyToken, requireRole('doctor'), doctorController.getSessions);

router.post('/sessions/:appointmentId/notes', verifyToken, requireRole('doctor'), doctorController.updateSessionNotes);

module.exports = router;