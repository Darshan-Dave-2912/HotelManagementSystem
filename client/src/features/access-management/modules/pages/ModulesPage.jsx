import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDialog, PageHeader, TablePagination } from '@/components/common'
import { ACTION_CODES, MODULE_CODES } from '@/constants/permissionCodes'
import { usePermissions } from '@/features/auth'
import { ModuleFormDialog, ModulesFilters, ModulesTable, ModuleViewDialog } from '../components'
import { useModuleMutations } from '../hooks/useModuleMutations'
import { useModulesTable } from '../hooks/useModulesTable'

export default function ModulesPage() {
  const { can } = usePermissions()
  const canCreate = can(MODULE_CODES.MODULES, ACTION_CODES.CREATE)
  const canUpdate = can(MODULE_CODES.MODULES, ACTION_CODES.UPDATE)
  const canDelete = can(MODULE_CODES.MODULES, ACTION_CODES.DELETE)

  const table = useModulesTable()
  const { createModule, updateModule, deleteModule } = useModuleMutations()

  const [formState, setFormState] = useState({ open: false, module: null })
  const [viewState, setViewState] = useState({ open: false, module: null })
  const [deleteState, setDeleteState] = useState({ open: false, module: null })

  const handleSave = async (payload) => {
    if (formState.module) {
      await updateModule.mutateAsync({ id: formState.module.id, payload })
    } else {
      await createModule.mutateAsync(payload)
    }
    setFormState((state) => ({ ...state, open: false }))
  }

  const handleDelete = async () => {
    try {
      await deleteModule.mutateAsync(deleteState.module.id)
      table.handleDeleted()
    } catch {
      // Error toast useModuleMutations me already handle hota hai.
    } finally {
      setDeleteState((state) => ({ ...state, open: false }))
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Modules"
        description="Manage the modules that permissions are granted on."
        action={
          canCreate && (
            <Button onClick={() => setFormState({ open: true, module: null })}>
              <Plus className="size-4" />
              Add module
            </Button>
          )
        }
      />

      <ModulesFilters
        search={table.search}
        onSearchChange={table.changeSearch}
        hasFilters={table.hasFilters}
        onReset={table.resetFilters}
      />

      {table.isError ? (
        <div className="space-y-3 rounded-lg border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            {table.error?.message || 'Could not load modules.'}
          </p>
          <Button variant="outline" onClick={() => table.refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <>
          <ModulesTable
            modules={table.modules}
            isLoading={table.isLoading}
            isFetching={table.isFetching}
            sort={table.sort}
            onSort={table.toggleSort}
            status={table.status}
            onStatusChange={table.changeStatus}
            onView={(module) => setViewState({ open: true, module })}
            onEdit={canUpdate ? (module) => setFormState({ open: true, module }) : undefined}
            onDelete={canDelete ? (module) => setDeleteState({ open: true, module }) : undefined}
          />
          <TablePagination
            pagination={table.pagination}
            onPageChange={table.setPage}
            onLimitChange={table.changeLimit}
          />
        </>
      )}

      <ModuleFormDialog
        open={formState.open}
        onOpenChange={(open) => setFormState((state) => ({ ...state, open }))}
        module={formState.module}
        onSubmit={handleSave}
      />

      <ModuleViewDialog
        open={viewState.open}
        onOpenChange={(open) => setViewState((state) => ({ ...state, open }))}
        module={viewState.module}
      />

      <ConfirmDialog
        open={deleteState.open}
        onOpenChange={(open) => setDeleteState((state) => ({ ...state, open }))}
        title="Delete module?"
        description={`Are you sure you want to delete the module "${deleteState.module?.name ?? ''}"? Permissions linked to this module will stop working. This action cannot be undone.`}
        confirmText="Delete"
        isLoading={deleteModule.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}