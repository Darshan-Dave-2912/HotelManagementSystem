import { useQuery } from '@tanstack/react-query'
import { permissionsService } from '@/services'
import { permissionKeys } from '../queryKeys'
import { usePermissionAccess } from './usePermissionAccess'

const EMPTY_MODULES = []

export function useRolePermissions(roleId, { enabled = true } = {}) {
  const { canView } = usePermissionAccess()

  const query = useQuery({
    queryKey: permissionKeys.role(roleId),
    queryFn: () => permissionsService.getRolePermissions(roleId),
    select: (res) => res.data,
    enabled: Boolean(roleId) && enabled && canView,
    staleTime: 0, // dialog har baar open hone par fresh data
  })

  return {
    role: query.data?.role ?? null,
    modules: query.data?.modules ?? EMPTY_MODULES,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  }
}
