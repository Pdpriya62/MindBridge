import api from './axiosInstance';

export const getPatientDashboard = () => api.get('/patient/dashboard');
export const getPatientAppointments = () => api.get('/patient/appointments');
export const bookAppointment = (data) => api.post('/patient/appointments', data);
export const cancelAppointment = (id) => api.delete(`/patient/appointments/${id}`);
export const getPatientSessions = () => api.get('/patient/sessions');