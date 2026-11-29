import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { moduleActionsService } from '@/services'
import { moduleActionKeys } from '../queryKeys'

export function useModuleActionMutations() {
  const queryClient = useQueryClient()
  const refreshList = () => queryClient.invalidateQueries({ queryKey: moduleActionKeys.lists() })

  const createModuleAction = useMutation({
    mutationFn: moduleActionsService.createModuleAction,
    onSuccess: (res) => {
      toast.success(res.message || 'Module action created successfully')
      refreshList()
    },
  })

  const updateModuleAction = useMutation({
    mutationFn: ({ id, payload }) => moduleActionsService.updateModuleAction(id, payload),
    onSuccess: (res) => {
      toast.success(res.message || 'Module action updated successfully')
      refreshList()
    },
  })

  const deleteModuleAction = useMutation({
    mutationFn: moduleActionsService.deleteModuleAction,
    onSuccess: (res) => {
      toast.success(res.message || 'Module action deleted successfully')
      refreshList()
    },
    onError: (error) => toast.error(error.message),
  })

  return { createModuleAction, updateModuleAction, deleteModuleAction }
}
