type Props = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: Props) {
  const prev = () => onChange(Math.max(1, page - 1))
  const next = () => onChange(Math.min(totalPages, page + 1))
  return (
    <div className="mt-4 flex items-center justify-center gap-3">
      <button
        className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
        onClick={prev}
        disabled={page <= 1}
      >
        Prev
      </button>
      <span className="text-sm text-gray-600">
        Page {page} / {totalPages || 1}
      </span>
      <button
        className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
        onClick={next}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination

