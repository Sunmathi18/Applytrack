import apiClient from './client';

export const getApplications = async (params = {}) => {
  const { data } = await apiClient.get('/applications', { params });
  return data;
};

export const getApplicationById = async (id) => {
  const { data } = await apiClient.get(`/applications/${id}`);
  return data;
};

export const createApplication = async (payload) => {
  const { data } = await apiClient.post('/applications', payload);
  return data;
};

export const updateApplication = async (id, payload) => {
  const { data } = await apiClient.put(`/applications/${id}`, payload);
  return data;
};

export const deleteApplication = async (id) => {
  const { data } = await apiClient.delete(`/applications/${id}`);
  return data;
};

export const getAnalytics = async () => {
  const { data } = await apiClient.get('/analytics');
  return data;
};
