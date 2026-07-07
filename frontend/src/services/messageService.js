import api from './api';

export const getMessages = () => api.get('/messages');
export const sendMessage = (data) => api.post('/messages', data);
export const deleteMessage = (id) => api.delete(`/messages/${id}`);
export const getStats = () => api.get('/messages/stats');
