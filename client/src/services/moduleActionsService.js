import api from '@/lib/axios'

export const getModuleActions = (params) =>
  api.get('/moduleAction', { params }).then((res) => res.data)
export const getModuleActionById = (id) => api.get(`/moduleAction/${id}`).then((res) => res.data)
export const createModuleAction = (payload) =>
  api.post('/moduleAction', payload).then((res) => res.data)
export const updateModuleAction = (id, payload) =>
  api.patch(`/moduleAction/${id}`, payload).then((res) => res.data)
export const deleteModuleAction = (id) => api.delete(`/moduleAction/${id}`).then((res) => res.data)
