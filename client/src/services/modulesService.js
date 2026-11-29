import api from '@/lib/axios'

export const getModules = (params) => api.get('/module', { params }).then((res) => res.data)
export const getModuleById = (id) => api.get(`/module/${id}`).then((res) => res.data)
export const createModule = (payload) => api.post('/module', payload).then((res) => res.data)
export const updateModule = (id, payload) => api.patch(`/module/${id}`, payload).then((res) => res.data)
export const deleteModule = (id) => api.delete(`/module/${id}`).then((res) => res.data)