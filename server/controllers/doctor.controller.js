const doctorModel = require('../models/doctor.model');

async function getDashboard(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor profile not found' });
    }

    const appointments = await doctorModel.getDoctorAppointments(doctorId);
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(a => a.appointment_date.toISOString().split('T')[0] === today);
    const upcoming = appointments.filter(a => a.status === 'upcoming');
    const completed = appointments.filter(a => a.status === 'completed');

    res.json({
      success: true,
      data: {
        todayAppointments,
        upcomingCount: upcoming.length,
        completedCount: completed.length
      }
    });
  } catch (err) {
    console.error('Doctor dashboard error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getAppointments(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const appointments = await doctorModel.getDoctorAppointments(doctorId);
    res.json({ success: true, data: appointments });
  } catch (err) {
    console.error('Get appointments error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function updateAppointmentStatus(req, res) {
  try {
    const { status } = req.body;
    if (!['completed', 'cancelled', 'no_show'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const updated = await doctorModel.updateAppointmentStatus(req.params.id, doctorId, status);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    if (status === 'completed') {
      await doctorModel.createSession(req.params.id);
    }

    res.json({ success: true, message: 'Status updated' });
  } catch (err) {
    console.error('Update status error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getPatients(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const patients = await doctorModel.getDoctorPatients(doctorId);
    res.json({ success: true, data: patients });
  } catch (err) {
    console.error('Get patients error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getPatientMood(req, res) {
  try {
    const moods = await doctorModel.getPatientMoodHistory(req.params.id);
    res.json({ success: true, data: moods });
  } catch (err) {
    console.error('Get patient mood error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getSchedule(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const schedule = await doctorModel.getDoctorAvailability(doctorId);
    res.json({ success: true, data: schedule });
  } catch (err) {
    console.error('Get schedule error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function addSchedule(req, res) {
  try {
    const { day_of_week, start_time, end_time } = req.body;
    if (!day_of_week || !start_time || !end_time) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const slotId = await doctorModel.addAvailabilitySlot(doctorId, day_of_week, start_time, end_time);
    res.status(201).json({ success: true, data: { availability_id: slotId } });
  } catch (err) {
    console.error('Add schedule error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function deleteSchedule(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const deleted = await doctorModel.deleteAvailabilitySlot(req.params.id, doctorId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    res.json({ success: true, message: 'Slot deleted' });
  } catch (err) {
    console.error('Delete schedule error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function getSessions(req, res) {
  try {
    const doctorId = await doctorModel.getDoctorIdByUserId(req.user.user_id);
    if (!doctorId) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    const sessions = await doctorModel.getDoctorSessions(doctorId);
    res.json({ success: true, data: sessions });
  } catch (err) {
    console.error('Get sessions error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

async function updateSessionNotes(req, res) {
  try {
    const { doctor_notes } = req.body;
    const updated = await doctorModel.updateSessionNotes(req.params.appointmentId, doctor_notes);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    res.json({ success: true, message: 'Notes updated' });
  } catch (err) {
    console.error('Update notes error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

module.exports = {
  getDashboard,
  getAppointments,
  updateAppointmentStatus,
  getPatients,
  getPatientMood,
  getSchedule,
  addSchedule,
  deleteSchedule,
  getSessions,
  updateSessionNotes
};