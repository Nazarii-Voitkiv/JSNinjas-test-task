import Container from '../components/layout/Container'
import SuperheroForm from '../components/heroes/SuperheroForm'
import { useCreateSuperhero } from '../hooks/useHeroMutations'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../components/common/Toast'
import { normalizeHeroPayload } from '../utils/normalize'

export default function HeroCreatePage() {
  const create = useCreateSuperhero()
  const navigate = useNavigate()
  const { show } = useToast()

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Create Superhero</h1>
      <SuperheroForm
        submitting={create.isPending}
        onSubmit={async (values) => {
          try {
            const hero = await create.mutateAsync(normalizeHeroPayload(values))
            show('Created', 'success')
            navigate(`/hero/${hero.id}`)
          } catch (e) {
            show((e as Error).message, 'error')
          }
        }}
      />
    </Container>
  )
}
