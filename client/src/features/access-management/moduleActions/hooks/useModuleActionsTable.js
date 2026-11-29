import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { moduleActionsService } from '@/services'
import { useDebounce } from '@/hooks/useDebounce'
import { moduleActionKeys } from '../queryKeys'

const DEFAULT_SORT = { sortBy: 'createdAt', sortOrder: 'DESC' }

export function useModuleActionsTable() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [moduleId, setModuleId] = useState('all')
  const [sort, setSort] = useState(DEFAULT_SORT)

  const debouncedSearch = useDebounce(search.trim(), 400)

  const params = {
    page,
    limit,
    sortBy: sort.sortBy,
    sortOrder: sort.sortOrder,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(status !== 'all' && { isActive: status === 'active' }),
    ...(moduleId !== 'all' && { moduleId }),
  }

  const query = useQuery({
    queryKey: moduleActionKeys.list(params),
    queryFn: () => moduleActionsService.getModuleActions(params),
    placeholderData: keepPreviousData,
  })

  const moduleActions = query.data?.data ?? []
  const pagination = query.data?.pagination

  const changeSearch = (value) => {
    setSearch(value)
    setPage(1)
  }

  const changeStatus = (value) => {
    setStatus(value)
    setPage(1)
  }

  const changeModule = (value) => {
    setModuleId(value)
    setPage(1)
  }

  const changeLimit = (value) => {
    setLimit(value)
    setPage(1)
  }

  const toggleSort = (sortBy) => {
    setSort((prev) =>
      prev.sortBy === sortBy
        ? { sortBy, sortOrder: prev.sortOrder === 'ASC' ? 'DESC' : 'ASC' }
        : { sortBy, sortOrder: 'ASC' },
    )
    setPage(1)
  }

  const resetFilters = () => {
    setSearch('')
    setStatus('all')
    setModuleId('all')
    setPage(1)
  }

  const handleDeleted = () => {
    if (moduleActions.length === 1 && page > 1) setPage((p) => p - 1)
  }

  return {
    moduleActions,
    pagination,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    search,
    status,
    moduleId,
    sort,
    hasFilters: search !== '' || status !== 'all' || moduleId !== 'all',
    setPage,
    changeSearch,
    changeStatus,
    changeModule,
    changeLimit,
    toggleSort,
    resetFilters,
    handleDeleted,
  }
}
