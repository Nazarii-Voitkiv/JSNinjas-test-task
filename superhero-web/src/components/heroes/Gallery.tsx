import ConfirmDialog from '../common/ConfirmDialog'
import Button from '../common/Button'
import type { SuperheroImage } from '../../types/hero'
import { useState } from 'react'
import { resolveAssetUrl } from '../../api/axios'

type Props = {
  images?: SuperheroImage[]
  onDelete: (imageId: string) => Promise<any> | void
}

export function Gallery({ images, onDelete }: Props) {
  const [confirmId, setConfirmId] = useState<string | null>(null)
  return (
    <div>
      {(images?.length ?? 0) === 0 ? (
        <div className="rounded border bg-white p-4 text-sm text-gray-500">No images</div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {(images ?? []).map((img) => (
            <div key={img.id} className="overflow-hidden rounded border bg-white shadow-sm">
              <img src={resolveAssetUrl(img.url)} alt={img.filename} className="h-40 w-full object-cover" />
              <div className="flex items-center justify-between p-2">
                <div className="truncate text-xs text-gray-600" title={img.filename}>
                  {img.filename}
                </div>
                <Button variant="danger" onClick={() => setConfirmId(img.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      <ConfirmDialog
        open={!!confirmId}
        title="Delete image?"
        description="This action cannot be undone."
        onCancel={() => setConfirmId(null)}
        onConfirm={async () => {
          if (confirmId) await onDelete(confirmId)
          setConfirmId(null)
        }}
      />
    </div>
  )
}

export default Gallery
