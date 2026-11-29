import { DataTable, RowActions, StatusBadge } from '@/components/common'
import { formatDate } from '@/utils/formatDate'
import { getActionModule } from '../utils/getActionModule'

export default function ModuleActionsTable({
  moduleActions,
  isLoading,
  isFetching,
  sort,
  onSort,
  onView,
  onEdit,
  onDelete,
  status,
  onStatusChange,
  moduleId,
  onModuleChange,
  moduleOptions,
}) {
  const columns = [
    {
      key: 'module',
      header: 'Module',
      cell: (moduleAction) => {
        const module = getActionModule(moduleAction)
        if (!module) return <span className="text-muted-foreground">-</span>
        return (
          <div className="flex flex-col">
            <span className="font-medium">{module.name}</span>
            <code className="w-fit rounded bg-muted px-1.5 py-0.5 text-xs">{module.code}</code>
          </div>
        )
      },
      filter: {
        value: moduleId,
        onChange: onModuleChange,
        label: 'Filter by module',
        options: [
          { label: 'All', value: 'all' },
          ...moduleOptions.map((module) => ({ label: module.name, value: String(module.id) })),
        ],
      },
    },
    {
      key: 'name',
      header: 'Action',
      sortKey: 'name',
      className: 'font-medium',
    },
    {
      key: 'code',
      header: 'Code',
      sortKey: 'code',
      cell: (moduleAction) => (
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{moduleAction.code}</code>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      cell: (moduleAction) => <StatusBadge active={moduleAction.isActive} />,
      filter: {
        value: status,
        onChange: onStatusChange,
        label: 'Filter by status',
        options: [
          { label: 'All', value: 'all' },
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ],
      },
    },
    {
      key: 'createdAt',
      header: 'Created',
      sortKey: 'createdAt',
      cell: (moduleAction) => formatDate(moduleAction.createdAt),
    },
    {
      key: 'updatedAt',
      header: 'Updated',
      sortKey: 'updatedAt',
      cell: (moduleAction) => formatDate(moduleAction.updatedAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headClassName: 'text-right',
      cell: (moduleAction) => (
        <RowActions
          onView={onView && (() => onView(moduleAction))}
          onEdit={onEdit && (() => onEdit(moduleAction))}
          onDelete={onDelete && (() => onDelete(moduleAction))}
        />
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={moduleActions}
      isLoading={isLoading}
      isFetching={isFetching}
      sort={sort}
      onSort={onSort}
      emptyMessage="No module actions found"
    />
  )
}