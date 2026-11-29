import { DataTable, RowActions, StatusBadge } from '@/components/common'
import { formatDate } from '@/utils/formatDate'

export default function ModulesTable({
  modules,
  isLoading,
  isFetching,
  sort,
  onSort,
  onView,
  onEdit,
  onDelete,
  status,
  onStatusChange,
}) {
  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortKey: 'name',
      className: 'font-medium',
    },
    {
      key: 'code',
      header: 'Code',
      sortKey: 'code',
      cell: (module) => (
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{module.code}</code>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      cell: (module) => <StatusBadge active={module.isActive} />,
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
      cell: (module) => formatDate(module.createdAt),
    },
    {
      key: 'updatedAt',
      header: 'Updated',
      sortKey: 'updatedAt',
      cell: (module) => formatDate(module.updatedAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      headClassName: 'text-right',
      cell: (module) => (
        <RowActions
          onView={onView && (() => onView(module))}
          onEdit={onEdit && (() => onEdit(module))}
          onDelete={onDelete && (() => onDelete(module))}
        />
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={modules}
      isLoading={isLoading}
      isFetching={isFetching}
      sort={sort}
      onSort={onSort}
      emptyMessage="No modules found"
    />
  )
}