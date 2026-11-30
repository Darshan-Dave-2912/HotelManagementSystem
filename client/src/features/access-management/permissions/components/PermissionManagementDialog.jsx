 import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { usePermissionAccess } from '../hooks/usePermissionAccess'
import { useRolePermissions } from '../hooks/useRolePermissions'
import { usePermissionSelection } from '../hooks/usePermissionSelection'
import { useSyncRolePermissions } from '../hooks/useSyncRolePermissions'
import { PermissionModuleAccordion } from './PermissionModuleAccordion'

export function PermissionManagementDialog({ open, onOpenChange, role, isOwnRole = false, isOwnRoleLoading = false, }) {
  const { canView, canEdit } = usePermissionAccess()
  const {
    role: loadedRole,
    modules,
    isLoading,
    isError,
    refetch,
  } = useRolePermissions(role?.id, { enabled: open })

  const selection = usePermissionSelection({ roleId: role?.id, modules, editable: canEdit })
  const syncPermissions = useSyncRolePermissions({ isOwnRole })
  const [confirmDiscard, setConfirmDiscard] = useState(false)

  const isSaving = syncPermissions.isPending
  const displayRole = loadedRole ?? role
  const isReady = canView && !isLoading && !isError
  const hasUnsavedChanges = canEdit && selection.isDirty

  const closeDialog = () => {
    setConfirmDiscard(false)
    selection.reset()
    onOpenChange(false)
  }

  const handleOpenChange = (next) => {
    if (next) {
      onOpenChange(true)
      return
    }
    if (isSaving) return
    if (hasUnsavedChanges) {
      setConfirmDiscard(true)
      return
    }
    closeDialog()
  }

  const handleSave = () => {
    if (!role || !canEdit || !selection.isDirty) return
    syncPermissions.mutate(
      { roleId: role.id, moduleActionIds: selection.moduleActionIds },
      { onSuccess: closeDialog },
    )
  }

  const renderBody = () => {
    if (!canView) {
      return (
        <p className="py-6 text-center text-sm text-muted-foreground">
          You do not have permission to view role permissions.
        </p>
      )
    }
    if (isLoading) {
      return (
        <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading permissions...
        </div>
      )
    }
    if (isError) {
      return (
        <div className="flex flex-col items-center gap-3 py-6 text-sm text-muted-foreground">
          <p>Failed to load permissions.</p>
          <Button type="button" variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )
    }
    if (modules.length === 0) {
      return (
        <p className="py-6 text-center text-sm text-muted-foreground">No modules available.</p>
      )
    }
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Selected permissions</span>
          <span className="font-medium tabular-nums">
            {selection.overall.selected} / {selection.overall.total}
          </span>
        </div>
        <div className="max-h-[55vh] overflow-y-auto">
          <PermissionModuleAccordion
            modules={modules}
            selection={selection}
            editable={canEdit}
          />
        </div>
      </div>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-xl"
        onInteractOutside={(e) => isSaving && e.preventDefault()}
        onEscapeKeyDown={(e) => isSaving && e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Manage Permissions</DialogTitle>
          <DialogDescription>
            {displayRole ? `${displayRole.name} (${displayRole.code})` : 'Role permissions'}
            {!canEdit && ' · View only'}
          </DialogDescription>
        </DialogHeader>

        {renderBody()}

        <DialogFooter className="sm:items-center">
          {confirmDiscard ? (
            <>
              <p className="text-sm text-muted-foreground sm:mr-auto">
                Discard unsaved changes?
              </p>
              <Button type="button" variant="outline" onClick={() => setConfirmDiscard(false)}>
                Keep editing
              </Button>
              <Button type="button" variant="destructive" onClick={closeDialog}>
                Discard
              </Button>
            </>
          ) : (
            <>
              <Button
                type="button"
                variant="outline"
                disabled={isSaving || !isReady || !selection.isDirty || isOwnRoleLoading}
                onClick={() => handleOpenChange(false)}
              >
                {canEdit ? 'Cancel' : 'Close'}
              </Button>
              {canEdit && (
                <Button
                  type="button"
                  disabled={isSaving || !isReady || !selection.isDirty}
                  onClick={handleSave}
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Permissions'
                  )}
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}