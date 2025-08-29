import { useQuery } from '@tanstack/react-query'
import { fetchSuperhero } from '../api/superheroes'

export function useSuperhero(id?: string) {
  return useQuery({
    queryKey: ['superhero', id],
    queryFn: () => fetchSuperhero(id!),
    enabled: Boolean(id),
  })
}

