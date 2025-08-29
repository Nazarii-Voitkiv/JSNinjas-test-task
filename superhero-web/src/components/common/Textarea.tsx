import type { TextareaHTMLAttributes } from 'react'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }

export function Textarea({ label, error, className = '', ...rest }: TextareaProps) {
  const inputId = (rest as any).id ?? (typeof (rest as any).name === 'string' ? (rest as any).name : undefined)
  const describedBy = error && inputId ? `${inputId}-error` : undefined
  return (
    <div className="block">
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-800" {...(inputId ? { htmlFor: inputId } : {})}>
          {label}
        </label>
      )}
      <textarea
        className={`w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        {...(inputId ? { id: inputId } : {})}
        aria-invalid={!!error || undefined}
        {...(describedBy ? { 'aria-describedby': describedBy } : {})}
        {...rest}
      />
      {error && (
        <span id={describedBy} className="mt-1 block text-xs text-red-600" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default Textarea
