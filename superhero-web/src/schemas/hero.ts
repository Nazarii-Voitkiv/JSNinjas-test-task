import { z } from 'zod'

export const heroSchema = z.object({
  nickname: z.string().min(2, 'Min 2 characters').max(50, 'Max 50 characters'),
  realName: z.string().min(2, 'Min 2 characters').max(50, 'Max 50 characters'),
  originDescription: z
    .string()
    .min(10, 'Min 10 characters')
    .max(5000, 'Max 5000 characters'),
  superpowers: z.array(z.string().min(2, 'Min 2 characters')).min(1, 'Add at least 1 superpower'),
  catchPhrase: z.string().max(200, 'Max 200 characters').optional(),
})

export type HeroFormValues = z.infer<typeof heroSchema>
