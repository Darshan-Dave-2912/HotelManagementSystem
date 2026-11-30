import { usePermissions } from '@/features/auth'
import { MODULE_CODES, ACTION_CODES } from '@/constants/permissionCodes'

export function usePermissionAccess() {
  const { can, isLoading } = usePermissions()

  const canView = can(MODULE_CODES.PERMISSIONS, ACTION_CODES.VIEW)
  // SYNC API ke liye backend dono GRANT aur REVOKE maangta hai
  const canEdit =
    can(MODULE_CODES.PERMISSIONS, ACTION_CODES.GRANT) &&
    can(MODULE_CODES.PERMISSIONS, ACTION_CODES.REVOKE)

  return { canView, canEdit, isLoading }
}
