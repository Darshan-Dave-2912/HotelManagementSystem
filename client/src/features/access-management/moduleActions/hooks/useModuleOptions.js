import { useQuery } from '@tanstack/react-query'
import { modulesService } from '@/services'
import { moduleKeys } from '@/features/access-management/modules/queryKeys'

// Constant rakha hai taaki query key stable rahe
const OPTIONS_PARAMS = { limit: 100, sortBy: 'name', sortOrder: 'ASC' }

export function useModuleOptions() {
  const query = useQuery({
    // moduleKeys.list ke prefix ke andar hai, isliye Modules page par
    // create/edit/delete hone par ye dropdown cache apne aap refresh ho jata hai
    queryKey: moduleKeys.list(OPTIONS_PARAMS),
    queryFn: () => modulesService.getModules(OPTIONS_PARAMS),
    select: (res) => res.data,
    staleTime: 60_000,
  })

  return {
    modules: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  }
}
