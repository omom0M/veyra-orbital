import type { ComponentProps } from 'react'

type ChoiceCardProps = Omit<ComponentProps<'input'>, 'type' | 'title'> & {
  title: string
  description?: string
}

// A radio input wrapped in a card. The input stays in the accessibility tree
// (sr-only, not display:none) so keyboard and screen readers work natively.
export function ChoiceCard({ title, description, ...props }: ChoiceCardProps) {
  return (
    <label className="block cursor-pointer">
      <input type="radio" className="peer sr-only" {...props} />
      <span className="block h-full rounded-2xl border border-ink/15 p-5 transition-colors duration-500 hover:border-ink/40 peer-checked:border-sunrise peer-checked:bg-sunrise/5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-sunrise">
        <span className="block font-display text-3xl leading-tight">{title}</span>
        {description ? (
          <span className="mt-2 block text-sm leading-relaxed text-muted">{description}</span>
        ) : null}
      </span>
    </label>
  )
}
