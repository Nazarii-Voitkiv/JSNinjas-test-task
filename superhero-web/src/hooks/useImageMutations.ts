import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteImage, uploadImages } from '../api/superheroes'

export function useUploadImages(superheroId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (files: File[]) => uploadImages(superheroId, files),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['superhero', superheroId] })
    },
  })
}

export function useDeleteImage(superheroId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (imageId: string) => deleteImage(superheroId, imageId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['superhero', superheroId] })
    },
  })
}

