import { Reveal } from './Reveal'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  body?: string
  id?: string
}

export function SectionHeader({ eyebrow, title, body, id }: SectionHeaderProps) {
  return (
    <Reveal className="max-w-3xl">
      <p className="text-xs tracking-[0.3em] text-sunrise uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1] tracking-[-0.02em] text-balance"
      >
        {title}
      </h2>
      {body ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{body}</p> : null}
    </Reveal>
  )
}
