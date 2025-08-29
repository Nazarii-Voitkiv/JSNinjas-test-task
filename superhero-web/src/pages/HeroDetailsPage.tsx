import { useParams } from 'react-router-dom'
import Container from '../components/layout/Container'
import { useSuperhero } from '../hooks/useSuperhero'
import Gallery from '../components/heroes/Gallery'
import ImageUploader from '../components/heroes/ImageUploader'
import { useDeleteImage, useUploadImages } from '../hooks/useImageMutations'
import { useToast } from '../components/common/Toast'

export default function HeroDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading, isError, error } = useSuperhero(id)
  const upload = useUploadImages(id!)
  const del = useDeleteImage(id!)
  const { show } = useToast()

  if (isLoading) return <Container>Loading…</Container>
  if (isError) return <Container><div className="text-red-600">{(error as Error).message}</div></Container>
  if (!data) return null

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">{data.nickname}</h1>
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded border bg-white p-4 shadow-sm">
          <div><span className="font-medium">Real name:</span> {data.realName}</div>
          <div>
            <div className="font-medium">Origin description</div>
            <p className="whitespace-pre-wrap text-sm text-gray-700">{data.originDescription}</p>
          </div>
          <div>
            <div className="font-medium">Superpowers</div>
            <ul className="list-inside list-disc text-sm text-gray-700">
              {data.superpowers.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          {data.catchPhrase && (
            <div><span className="font-medium">Catch phrase:</span> {data.catchPhrase}</div>
          )}
        </div>
        <div className="rounded border bg-white p-4 shadow-sm">
          <h2 className="mb-2 font-medium">Add images</h2>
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
    </Container>
  )
}
