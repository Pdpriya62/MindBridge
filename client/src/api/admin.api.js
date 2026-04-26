import api from './axiosInstance';

export const getAdminUsers = () => api.get('/admin/users');
export const createAdminUser = (data) => api.post('/admin/users', data);
export const updateAdminUser = (id, data) => api.put(`/admin/users/${id}`, data);
export const getAdminDoctors = () => api.get('/admin/doctors');
export const approveDoctor = (id) => api.put(`/admin/doctors/${id}/approve`);
export const updateDoctor = (id, data) => api.put(`/admin/doctors/${id}`, data);
export const getAdminStats = () => api.get('/admin/stats');