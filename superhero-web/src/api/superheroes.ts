import { api, API_PREFIX } from './axios'
import type {
  CreateSuperheroPayload,
  PaginatedResponse,
  SuperheroDTO,
  SuperheroImage,
  SuperheroListItem,
  UpdateSuperheroPayload,
} from '../types/hero'

export async function fetchSuperheroes(page = 1, limit = 5) {
  const { data } = await api.get<PaginatedResponse<SuperheroListItem>>(`${API_PREFIX}/superheroes`, {
    params: { page, limit },
  })
  return data
}

export async function fetchSuperhero(id: string) {
  const { data } = await api.get<SuperheroDTO>(`${API_PREFIX}/superheroes/${id}`)
  return data
}

export async function createSuperhero(payload: CreateSuperheroPayload) {
  const { data } = await api.post<SuperheroDTO>(`${API_PREFIX}/superheroes`, payload)
  return data
}

export async function updateSuperhero(id: string, payload: UpdateSuperheroPayload) {
  const { data } = await api.patch<SuperheroDTO>(`${API_PREFIX}/superheroes/${id}`, payload)
  return data
}

export async function deleteSuperhero(id: string) {
  await api.delete<void>(`${API_PREFIX}/superheroes/${id}`)
  return true
}

export async function uploadImages(superheroId: string, files: File[]) {
  const form = new FormData()
  for (const f of files) form.append('files', f)
  const { data } = await api.post<SuperheroImage[]>(
    `${API_PREFIX}/superheroes/${superheroId}/images`,
    form,
  )
  return data
}

export async function deleteImage(superheroId: string, imageId: string) {
  await api.delete<void>(`${API_PREFIX}/superheroes/${superheroId}/images/${imageId}`)
  return true
}
