import { useCallback, useMemo, useState } from 'react'
import Button from '../common/Button'

type Props = {
  onUpload: (files: File[]) => Promise<any> | void
}

const MAX_SIZE = 5 * 1024 * 1024

export function ImageUploader({ onUpload }: Props) {
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<string[]>([])
  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files])

  const validate = (incoming: File[]) => {
    const ok: File[] = []
    const errs: string[] = []
    for (const f of incoming) {
      if (!f.type.startsWith('image/')) {
        errs.push(`${f.name}: not an image`)
        continue
      }
      if (f.size > MAX_SIZE) {
        errs.push(`${f.name}: exceeds 5MB`)
        continue
      }
      ok.push(f)
    }
    setErrors(errs)
    return ok
  }

  const onSelect = (list: FileList | null) => {
    if (!list) return
    const incoming = Array.from(list)
    setFiles((prev) => [...prev, ...validate(incoming)])
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    onSelect(e.dataTransfer.files)
  }, [])

  const clear = () => setFiles([])

  const upload = async () => {
    if (files.length === 0) return
    await onUpload(files)
    clear()
  }

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed p-6 text-sm text-gray-600 hover:bg-gray-50"
      >
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => onSelect(e.target.files)}
          className="hidden"
          id="uploader-input"
        />
        <label htmlFor="uploader-input" className="cursor-pointer">
          Drag & drop images here or click to select
        </label>
      </div>
      {errors.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-xs text-red-600">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <div className="mt-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm text-gray-700">Selected {files.length} file(s)</div>
            <div className="flex gap-2">
              <Button variant="secondary" type="button" onClick={clear}>
                Clear
              </Button>
              <Button type="button" onClick={upload}>
                Upload
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
            {previews.map((src, i) => (
              <img key={i} src={src} className="h-24 w-full rounded object-cover" />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageUploader

