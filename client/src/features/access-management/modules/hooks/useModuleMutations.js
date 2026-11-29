import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { modulesService } from '@/services'
import { moduleKeys } from '../queryKeys'

export function useModuleMutations() {
  const queryClient = useQueryClient()
  const refreshList = () => queryClient.invalidateQueries({ queryKey: moduleKeys.lists() })

  const createModule = useMutation({
    mutationFn: modulesService.createModule,
    onSuccess: (res) => {
      toast.success(res.message || 'Module created successfully')
      refreshList()
    },
  })

  const updateModule = useMutation({
    mutationFn: ({ id, payload }) => modulesService.updateModule(id, payload),
    onSuccess: (res) => {
      toast.success(res.message || 'Module updated successfully')
      refreshList()
    },
  })

  const deleteModule = useMutation({
    mutationFn: modulesService.deleteModule,
    onSuccess: (res) => {
      toast.success(res.message || 'Module deleted successfully')
      refreshList()
    },
    onError: (error) => toast.error(error.message),
  })

  return { createModule, updateModule, deleteModule }
}