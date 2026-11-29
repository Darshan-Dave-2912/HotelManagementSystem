import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDialog, PageHeader, TablePagination } from '@/components/common'
import { ACTION_CODES, MODULE_CODES } from '@/constants/permissionCodes'
import { usePermissions } from '@/features/auth'
import {
  ModuleActionFormDialog,
  ModuleActionsFilters,
  ModuleActionsTable,
  ModuleActionViewDialog,
} from '../components'
import { useModuleActionMutations } from '../hooks/useModuleActionMutations'
import { useModuleActionsTable } from '../hooks/useModuleActionsTable'
import { useModuleOptions } from '../hooks/useModuleOptions'

export default function ModuleActionsPage() {
  const { can } = usePermissions()
  const canCreate = can(MODULE_CODES.MODULE_ACTIONS, ACTION_CODES.CREATE)
  const canUpdate = can(MODULE_CODES.MODULE_ACTIONS, ACTION_CODES.UPDATE)
  const canDelete = can(MODULE_CODES.MODULE_ACTIONS, ACTION_CODES.DELETE)

  const table = useModuleActionsTable()
  const moduleOptions = useModuleOptions()
  const { createModuleAction, updateModuleAction, deleteModuleAction } = useModuleActionMutations()

  const [formState, setFormState] = useState({ open: false, moduleAction: null })
  const [viewState, setViewState] = useState({ open: false, moduleAction: null })
  const [deleteState, setDeleteState] = useState({ open: false, moduleAction: null })

  const handleSave = async (payload) => {
    if (formState.moduleAction) {
      await updateModuleAction.mutateAsync({ id: formState.moduleAction.id, payload })
    } else {
      await createModuleAction.mutateAsync(payload)
    }
    setFormState((state) => ({ ...state, open: false }))
  }

  const handleDelete = async () => {
    try {
      await deleteModuleAction.mutateAsync(deleteState.moduleAction.id)
      table.handleDeleted()
    } catch {
      // Error toast useModuleActionMutations me already handle hota hai.
    } finally {
      setDeleteState((state) => ({ ...state, open: false }))
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Module Actions"
        description="Manage the actions available under each module."
        action={
          canCreate && (
            <Button onClick={() => setFormState({ open: true, moduleAction: null })}>
              <Plus className="size-4" />
              Add module action
            </Button>
          )
        }
      />

      <ModuleActionsFilters
        search={table.search}
        onSearchChange={table.changeSearch}
        hasFilters={table.hasFilters}
        onReset={table.resetFilters}
      />

      {table.isError ? (
        <div className="space-y-3 rounded-lg border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            {table.error?.message || 'Could not load module actions.'}
          </p>
          <Button variant="outline" onClick={() => table.refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <>
          <ModuleActionsTable
            moduleActions={table.moduleActions}
            isLoading={table.isLoading}
            isFetching={table.isFetching}
            sort={table.sort}
            onSort={table.toggleSort}
            status={table.status}
            onStatusChange={table.changeStatus}
            moduleId={table.moduleId}
            onModuleChange={table.changeModule}
            moduleOptions={moduleOptions.modules}
            onView={(moduleAction) => setViewState({ open: true, moduleAction })}
            onEdit={
              canUpdate ? (moduleAction) => setFormState({ open: true, moduleAction }) : undefined
            }
            onDelete={
              canDelete ? (moduleAction) => setDeleteState({ open: true, moduleAction }) : undefined
            }
          />
          <TablePagination
            pagination={table.pagination}
            onPageChange={table.setPage}
            onLimitChange={table.changeLimit}
          />
        </>
      )}

      <ModuleActionFormDialog
        open={formState.open}
        onOpenChange={(open) => setFormState((state) => ({ ...state, open }))}
        moduleAction={formState.moduleAction}
        onSubmit={handleSave}
        modules={moduleOptions.modules}
        modulesLoading={moduleOptions.isLoading}
        modulesError={moduleOptions.isError}
        onRetryModules={moduleOptions.refetch}
      />

      <ModuleActionViewDialog
        open={viewState.open}
        onOpenChange={(open) => setViewState((state) => ({ ...state, open }))}
        moduleAction={viewState.moduleAction}
      />

      <ConfirmDialog
        open={deleteState.open}
        onOpenChange={(open) => setDeleteState((state) => ({ ...state, open }))}
        title="Delete module action?"
        description={`Are you sure you want to delete the action "${deleteState.moduleAction?.name ?? ''}"? Permissions linked to this action will stop working. This action cannot be undone.`}
        confirmText="Delete"
        isLoading={deleteModuleAction.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}