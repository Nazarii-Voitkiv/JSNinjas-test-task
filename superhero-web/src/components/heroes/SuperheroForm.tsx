import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { heroSchema, type HeroFormValues } from '../../schemas/hero'
import Input from '../common/Input'
import Textarea from '../common/Textarea'
import TagInput from '../common/TagInput'
import Button from '../common/Button'

type Props = {
  defaultValues?: Partial<HeroFormValues>
  onSubmit: (values: HeroFormValues) => Promise<any> | void
  submitting?: boolean
}

export function SuperheroForm({ defaultValues, onSubmit, submitting }: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<HeroFormValues>({
    resolver: zodResolver(heroSchema),
    defaultValues: {
      nickname: '',
      realName: '',
      originDescription: '',
      superpowers: [],
      catchPhrase: '',
      ...defaultValues,
    },
  })

  const superpowers = watch('superpowers') || []

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Nickname" error={errors.nickname?.message} {...register('nickname')} />
      <Input label="Real Name" error={errors.realName?.message} {...register('realName')} />
      <Textarea
        label="Origin Description"
        rows={5}
        error={errors.originDescription?.message}
        {...register('originDescription')}
      />
      <div>
        <div className="mb-1 text-sm text-gray-700">Superpowers</div>
        <TagInput
          value={superpowers}
          onChange={(next) => setValue('superpowers', next, { shouldValidate: true })}
          placeholder="Add superpower"
        />
        {errors.superpowers?.message && (
          <div className="mt-1 text-xs text-red-600">{errors.superpowers.message as string}</div>
        )}
      </div>
      <Input label="Catch Phrase" error={errors.catchPhrase?.message} {...register('catchPhrase')} />

      <div className="pt-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save'}
        </Button>
      </div>
    </form>
  )
}

export default SuperheroForm
