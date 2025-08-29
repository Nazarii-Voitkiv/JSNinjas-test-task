import { Link } from 'react-router-dom'
import Button from '../common/Button'
import type { SuperheroListItem } from '../../types/hero'
import { resolveAssetUrl } from '../../api/axios'

type Props = {
  hero: SuperheroListItem
  onDelete?: (id: string) => void
}

export function SuperheroCard({ hero, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="h-16 w-16 overflow-hidden rounded bg-gray-100">
          {hero.previewImageUrl ? (
            <img src={resolveAssetUrl(hero.previewImageUrl)} alt={hero.nickname} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-gray-500">No image</div>
          )}
        </div>
        <div>
          <div className="text-sm font-medium">{hero.nickname}</div>
          <div className="text-xs text-gray-500">ID: {hero.id}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Link to={`/hero/${hero.id}`}>
          <Button variant="ghost">View</Button>
        </Link>
        <Link to={`/hero/${hero.id}/edit`}>
          <Button variant="secondary">Edit</Button>
        </Link>
        <Button variant="danger" onClick={() => onDelete?.(hero.id)}>
          Delete
        </Button>
      </div>
    </div>
  )
}

export default SuperheroCard
