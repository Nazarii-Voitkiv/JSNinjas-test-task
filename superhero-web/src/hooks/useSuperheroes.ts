import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchSuperheroes } from '../api/superheroes'
import type { PaginatedResponse, SuperheroListItem } from '../types/hero'

export function useSuperheroes(page: number, limit = 5) {
  return useQuery<PaginatedResponse<SuperheroListItem>>({
    queryKey: ['superheroes', { page, limit }],
    queryFn: () => fetchSuperheroes(page, limit),
    placeholderData: keepPreviousData,
  })
}
