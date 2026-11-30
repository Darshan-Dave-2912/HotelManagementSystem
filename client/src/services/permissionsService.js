import api from '@/lib/axios'

export const getRolePermissions = (roleId) =>
  api.get(`/permissions/roles/${roleId}`).then((res) => res.data)

export const syncRolePermissions = (roleId, moduleActionIds) =>
  api.put(`/permissions/roles/${roleId}/sync`, { moduleActionIds }).then((res) => res.data)
