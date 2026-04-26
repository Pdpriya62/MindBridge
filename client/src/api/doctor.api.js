import api from './axiosInstance';

export const getDoctorDashboard = () => api.get('/doctor/dashboard');
export const getDoctorAppointments = () => api.get('/doctor/appointments');
export const updateAppointmentStatus = (id, status) => api.put(`/doctor/appointments/${id}/status`, { status });
export const getDoctorPatients = () => api.get('/doctor/patients');
export const getPatientMood = (patientId) => api.get(`/doctor/patients/${patientId}/mood`);
export const getDoctorSchedule = () => api.get('/doctor/schedule');
export const addScheduleSlot = (data) => api.post('/doctor/schedule', data);
export const deleteScheduleSlot = (id) => api.delete(`/doctor/schedule/${id}`);
export const getDoctorSessions = () => api.get('/doctor/sessions');
export const addSessionNotes = (appointmentId, notes) => api.post(`/doctor/sessions/${appointmentId}/notes`, { doctor_notes: notes });