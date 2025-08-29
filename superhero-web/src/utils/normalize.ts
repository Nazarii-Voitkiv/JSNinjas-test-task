import type { CreateSuperheroPayload } from '../types/hero'
import type { HeroFormValues } from '../schemas/hero'

export function normalizeHeroPayload(values: HeroFormValues): CreateSuperheroPayload {
  const nickname = values.nickname.trim()
  const realName = values.realName.trim()
  const originDescription = values.originDescription.trim()
  const superpowers = (values.superpowers || [])
    .map((s) => s.trim())
    .filter(Boolean)
  const catchPhrase = (values.catchPhrase || '').trim()

  const payload: CreateSuperheroPayload = {
    nickname,
    realName,
    originDescription,
    superpowers,
    catchPhrase,
  }
  return payload
}
