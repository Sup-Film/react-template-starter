import { useSuspenseQuery } from '@tanstack/react-query'
import { homeApi } from '../api/homeApi'

export const homeQueryKey = ['home', 'welcome'] as const

export const useHomeData = () => {
  return useSuspenseQuery({
    queryKey: homeQueryKey,
    queryFn: homeApi.getWelcome
  })
}
