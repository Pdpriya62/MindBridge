const appointmentModel = require('../models/appointment.model');
const moodModel = require('../models/moodlog.model');
const journalModel = require('../models/journal.model');
const sessionModel = require('../models/session.model');

const getDashboard = async (req, res) => {
  try {
    const patientId = await appointmentModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient profile not found' });
    }

    const [upcomingAppointments, recentMoods, recentJournals] = await Promise.all([
      appointmentModel.getUpcomingAppointments(patientId),
      moodModel.getRecentMoods(patientId),
      journalModel.getRecentEntries(patientId)
    ]);

    res.json({
      success: true,
      data: {
        nextAppointment: upcomingAppointments[0] || null,
        upcomingCount: upcomingAppointments.length,
        recentMood: recentMoods[0] || null,
        recentJournals: recentJournals.slice(0, 3)
      }
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAppointments = async (req, res) => {
  try {
    const patientId = await appointmentModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const [upcoming, past] = await Promise.all([
      appointmentModel.getUpcomingAppointments(patientId),
      appointmentModel.getPastAppointments(patientId)
    ]);

    res.json({ success: true, data: { upcoming, past } });
  } catch (err) {
    console.error('Get appointments error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const bookAppointment = async (req, res) => {
  try {
    const { doctor_id, appointment_date, start_time, end_time } = req.body;
    if (!doctor_id || !appointment_date || !start_time || !end_time) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const patientId = await appointmentModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const appointmentId = await appointmentModel.bookAppointment(
      patientId, doctor_id, appointment_date, start_time, end_time
    );

    res.status(201).json({ success: true, data: { appointment_id: appointmentId } });
  } catch (err) {
    console.error('Book appointment error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const patientId = await appointmentModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const cancelled = await appointmentModel.cancelAppointment(req.params.id, patientId);
    if (!cancelled) {
      return res.status(400).json({ success: false, message: 'Cannot cancel this appointment' });
    }

    res.json({ success: true, message: 'Appointment cancelled' });
  } catch (err) {
    console.error('Cancel appointment error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getSessions = async (req, res) => {
  try {
    const patientId = await appointmentModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const sessions = await sessionModel.getSessionsByPatient(patientId);
    res.json({ success: true, data: sessions });
  } catch (err) {
    console.error('Get sessions error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getDashboard,
  getAppointments,
  bookAppointment,
  cancelAppointment,
  getSessions
};