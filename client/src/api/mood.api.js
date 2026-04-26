import api from './axiosInstance';

export const getMoods = () => api.get('/mood');
export const createMood = (data) => api.post('/mood', data);
export const getMoodTrends = () => api.get('/mood/trends');
export const getMoodTags = () => api.get('/mood/tags');
export const createMoodTag = (tagName) => api.post('/mood/tags', { tag_name: tagName });