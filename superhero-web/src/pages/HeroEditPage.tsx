import { useNavigate, useParams } from 'react-router-dom'
import Container from '../components/layout/Container'
import SuperheroForm from '../components/heroes/SuperheroForm'
import { useSuperhero } from '../hooks/useSuperhero'
import { useUpdateSuperhero } from '../hooks/useHeroMutations'
import { useToast } from '../components/common/Toast'
import { useDeleteImage, useUploadImages } from '../hooks/useImageMutations'
import ImageUploader from '../components/heroes/ImageUploader'
import Gallery from '../components/heroes/Gallery'
import { normalizeHeroPayload } from '../utils/normalize'

export default function HeroEditPage() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading, isError, error } = useSuperhero(id)
  const update = useUpdateSuperhero(id!)
  const upload = useUploadImages(id!)
  const del = useDeleteImage(id!)
  const { show } = useToast()
  const navigate = useNavigate()

  if (isLoading) return <Container>Loading…</Container>
  if (isError) return <Container><div className="text-red-600">{(error as Error).message}</div></Container>
  if (!data) return null

  return (
    <Container>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Edit: {data.nickname}</h1>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded border bg-white p-4 shadow-sm">
          <SuperheroForm
            defaultValues={{
              nickname: data.nickname,
              realName: data.realName,
              originDescription: data.originDescription,
              superpowers: data.superpowers,
              catchPhrase: data.catchPhrase || '',
            }}
            submitting={update.isPending}
            onSubmit={async (values) => {
              try {
                await update.mutateAsync(normalizeHeroPayload(values))
                show('Saved', 'success')
              } catch (e) {
                show((e as Error).message, 'error')
              }
            }}
          />
        </div>
        <div className="space-y-4">
          <div className="rounded border bg-white p-4 shadow-sm">
            <h2 className="mb-2 font-medium">Manage images</h2>
            <ImageUploader
              onUpload={async (files) => {
                try {
                  await upload.mutateAsync(files)
                  show('Images uploaded', 'success')
                } catch (e) {
                  show((e as Error).message, 'error')
                }
              }}
            />
          </div>
          <div className="rounded border bg-white p-4 shadow-sm">
            <h2 className="mb-2 font-medium">Gallery</h2>
            <Gallery
              images={data.images}
              onDelete={async (imageId) => {
                try {
                  await del.mutateAsync(imageId)
                  show('Image deleted', 'success')
                } catch (e) {
                  show((e as Error).message, 'error')
                }
              }}
            />
          </div>
          <div>
            <button className="text-sm text-blue-600 underline" onClick={() => navigate(`/hero/${id}`)}>
              View details
            </button>
          </div>
        </div>
      </div>
    </Container>
  )
}
