import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useSuperheroes } from '../hooks/useSuperheroes'
import SuperheroCard from '../components/heroes/SuperheroCard'
import Pagination from '../components/heroes/Pagination'
import Container from '../components/layout/Container'
import { useDeleteSuperhero } from '../hooks/useHeroMutations'
import ConfirmDialog from '../components/common/ConfirmDialog'
import Button from '../components/common/Button'

export default function HomePage() {
  const [sp, setSp] = useSearchParams()
  const navigate = useNavigate()
  const pageParam = Number(sp.get('page') || '1')
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1
  const { data, isLoading, isError, error } = useSuperheroes(page, 5)

  const [deleteId, setDeleteId] = useState<string | null>(null)
  const del = useDeleteSuperhero()

  const onPageChange = (p: number) => {
    setSp((prev) => {
      const next = new URLSearchParams(prev)
      next.set('page', String(p))
      return next
    })
  }

  const content = useMemo(() => {
    if (isLoading) return <div className="p-8 text-center text-gray-500">Loading…</div>
    if (isError) return <div className="p-8 text-center text-red-600">{(error as Error).message}</div>
    const items = Array.isArray((data as any)?.items) ? (data as any).items : []
    if (items.length === 0)
      return (
        <div className="rounded border bg-white p-8 text-center">
          <div className="mb-3 text-gray-700">No superheroes yet</div>
          <Button onClick={() => navigate('/hero/new')}>Create a hero</Button>
        </div>
      )
    return (
      <div className="space-y-3">
        {items.map((h: any) => (
          <SuperheroCard key={h.id} hero={h} onDelete={(id) => setDeleteId(id)} />)
        )}
        <Pagination page={(data as any)?.page ?? 1} totalPages={(data as any)?.totalPages ?? 1} onChange={onPageChange} />
      </div>
    )
  }, [isLoading, isError, error, data])

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Superheroes</h1>
      {content}
      <ConfirmDialog
        open={!!deleteId}
        title="Delete hero?"
        description="This action cannot be undone."
        onCancel={() => setDeleteId(null)}
        onConfirm={async () => {
          try {
            if (deleteId) await del.mutateAsync(deleteId)
          } catch (e) {
            // optional toast could be added here if we lift it
            console.error(e)
          } finally {
            setDeleteId(null)
          }
        }}
      />
    </Container>
  )
}
