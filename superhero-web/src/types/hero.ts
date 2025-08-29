export interface SuperheroListItem {
  id: string
  nickname: string
  previewImageUrl: string | null
}

export interface SuperheroImage {
  id: string
  url: string
  filename: string
}

export interface SuperheroDTO {
  id: string
  nickname: string
  realName: string
  originDescription: string
  superpowers: string[]
  catchPhrase?: string | null
  images: SuperheroImage[]
  previewImageUrl?: string | null
}

export interface PaginatedResponse<T> {
  items: T[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface CreateSuperheroPayload {
  nickname: string
  realName: string
  originDescription: string
  superpowers: string[]
  catchPhrase: string
}

export type UpdateSuperheroPayload = Partial<CreateSuperheroPayload>
