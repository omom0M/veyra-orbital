import { useEffect, useRef } from 'react'
import { Link } from 'react-router'

export function StepSuccess({ reference, email }: { reference: string; email: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div role="status">
      <p className="text-xs tracking-[0.3em] text-sunrise uppercase">Reservation received</p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 font-display text-6xl leading-none focus:outline-none md:text-7xl"
      >
        Your seat is held.
      </h2>
      <p className="mt-8 max-w-md leading-relaxed text-muted">
        We will write to <span className="text-ink">{email}</span> with next steps. Keep this
        reference to hand.
      </p>
      <p className="mt-8 font-display text-5xl tracking-[0.08em]">{reference}</p>

      <Link
        to="/"
        className="mt-12 inline-block rounded-full border border-ink/25 px-8 py-4 text-sm tracking-[0.08em] transition-colors duration-500 hover:border-sunrise hover:text-sunrise"
      >
        Back to the station
      </Link>
    </div>
  )
}
