import api from './axiosInstance';

export const getDoctors = () => api.get('/doctors');
export const getDoctorSlots = (id, date) => api.get(`/doctors/${id}/slots?date=${date}`);
export const getDoctorSchedule = (id) => api.get(`/doctors/${id}/schedule`);