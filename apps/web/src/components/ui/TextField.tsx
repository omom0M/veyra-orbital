import { useId, type ComponentProps } from 'react'

type FieldProps = {
  label: string
  error?: string
  hint?: string
}

const controlClass =
  'w-full border-0 border-b bg-transparent py-3 text-lg text-ink placeholder:text-muted/60 transition-colors duration-500 focus:outline-none focus-visible:outline-none'

function borderClass(error?: string) {
  return error ? 'border-danger' : 'border-ink/20 focus:border-sunrise'
}

function FieldShell({
  id,
  label,
  error,
  hint,
  children,
}: FieldProps & { id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs tracking-[0.18em] text-muted uppercase">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`
  return hint ? `${id}-hint` : undefined
}

export function TextField({ label, error, hint, ...props }: FieldProps & ComponentProps<'input'>) {
  const id = useId()

  return (
    <FieldShell id={id} label={label} error={error} hint={hint}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${controlClass} ${borderClass(error)}`}
        {...props}
      />
    </FieldShell>
  )
}

export function TextArea({ label, error, hint, ...props }: FieldProps & ComponentProps<'textarea'>) {
  const id = useId()

  return (
    <FieldShell id={id} label={label} error={error} hint={hint}>
      <textarea
        id={id}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${controlClass} resize-none ${borderClass(error)}`}
        {...props}
      />
    </FieldShell>
  )
}
