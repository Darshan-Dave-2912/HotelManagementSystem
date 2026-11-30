import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { permissionsService } from '@/services'
import { authKeys } from '@/features/auth/queryKeys'
import { permissionKeys } from '../queryKeys'

export function useSyncRolePermissions({ isOwnRole = false } = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ roleId, moduleActionIds }) =>
      permissionsService.syncRolePermissions(roleId, moduleActionIds),
    onSuccess: (res, { roleId }) => {
      toast.success(res.message || 'Role permissions synced successfully')
      queryClient.invalidateQueries({ queryKey: permissionKeys.role(roleId) })
      // Apne hi role ki permissions badli hon to sidebar/guards turant update hon
      if (isOwnRole) {
        queryClient.invalidateQueries({ queryKey: authKeys.permissions() })
      }
    },
    onError: (error) => toast.error(error.message),
  })
}
