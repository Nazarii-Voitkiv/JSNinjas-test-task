import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSuperhero, deleteSuperhero, updateSuperhero } from '../api/superheroes'
import type { CreateSuperheroPayload, UpdateSuperheroPayload } from '../types/hero'

export function useCreateSuperhero() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateSuperheroPayload) => createSuperhero(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['superheroes'] })
    },
  })
}

export function useUpdateSuperhero(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateSuperheroPayload) => updateSuperhero(id, payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['superhero', id] })
      void qc.invalidateQueries({ queryKey: ['superheroes'] })
    },
  })
}

export function useDeleteSuperhero() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteSuperhero(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['superheroes'] })
    },
  })
}

