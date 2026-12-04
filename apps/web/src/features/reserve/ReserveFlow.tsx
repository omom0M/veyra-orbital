import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router'
import { easeOutExpo } from '../../lib/motion'
import { ReservationError, submitReservation } from './api'
import { CABIN_IDS, TIER_IDS } from './content'
import { reservationSchema, STEP_FIELDS, type ReservationValues } from './schema'
import { StepCabin } from './steps/StepCabin'
import { StepDate } from './steps/StepDate'
import { StepDetails } from './steps/StepDetails'
import { StepIndicator } from './StepIndicator'
import { StepSuccess } from './StepSuccess'
import { Summary } from './Summary'

const STEPS = [
  { title: 'When do you fly?', Component: StepDate },
  { title: 'Choose your cabin', Component: StepCabin },
  { title: 'Who is travelling?', Component: StepDetails },
]

const LAST_STEP = STEPS.length - 1

function pick<T extends string>(options: readonly T[], value: string | null) {
  return options.find((option) => option === value)
}

export function ReserveFlow() {
  const [params] = useSearchParams()
  const reduce = useReducedMotion()
  const headingRef = useRef<HTMLHeadingElement>(null)

  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<{ reference: string; email: string } | null>(null)

  const methods = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    mode: 'onTouched',
    defaultValues: {
      tier: pick(TIER_IDS, params.get('tier')) ?? 'voyager',
      cabin: pick(CABIN_IDS, params.get('cabin')),
      guests: 1,
      notes: '',
    },
  })

  // Move focus to the step heading so keyboard and screen reader users land on the new content.
  useEffect(() => {
    if (step > 0) headingRef.current?.focus()
  }, [step])

  function goTo(next: number) {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  async function goNext() {
    const valid = await methods.trigger(STEP_FIELDS[step])
    if (valid) goTo(step + 1)
  }

  async function onSubmit(values: ReservationValues) {
    setSubmitting(true)
    setFormError(null)

    try {
      const reference = await submitReservation(values)
      setConfirmation({ reference, email: values.email })
    } catch (error) {
      if (!(error instanceof ReservationError)) {
        setFormError('Something went wrong. Please try again.')
        return
      }

      setFormError(error.message)

      // Show server-side field errors on the step they belong to.
      const entries = Object.entries(error.fields ?? {}).filter(([name]) => name !== 'form')
      for (const [name, message] of entries) {
        methods.setError(name as keyof ReservationValues, { type: 'server', message })
      }
      const first = entries[0]?.[0]
      const target = STEP_FIELDS.findIndex((fields) => (fields as readonly string[]).includes(first ?? ''))
      if (target >= 0 && target !== step) goTo(target)
    } finally {
      setSubmitting(false)
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step < LAST_STEP) void goNext()
    else void methods.handleSubmit(onSubmit)(event)
  }

  const { Component, title } = STEPS[step] ?? STEPS[0]!
  const slide = reduce ? 0 : 48

  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-16 px-6 pt-32 pb-24 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
      <aside className="lg:sticky lg:top-32 lg:self-start">
        <p className="text-xs tracking-[0.3em] text-sunrise uppercase">Reserve a seat</p>
        <h1 className="mt-6 font-display text-5xl leading-[1] tracking-[-0.02em] md:text-6xl">
          Your place in <span className="italic">orbit</span>.
        </h1>
        <div className="mt-10 hidden lg:block">
          <FormProvider {...methods}>
            <Summary />
          </FormProvider>
        </div>
      </aside>

      <div>
        {confirmation ? (
          <StepSuccess reference={confirmation.reference} email={confirmation.email} />
        ) : (
          <FormProvider {...methods}>
            <StepIndicator current={step} />

            <form onSubmit={handleFormSubmit} noValidate className="mt-12">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({ opacity: 0, x: dir * slide }),
                    center: { opacity: 1, x: 0 },
                    exit: (dir: number) => ({ opacity: 0, x: dir * -slide }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduce ? 0 : 0.5, ease: easeOutExpo }}
                >
                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="mb-10 font-display text-4xl leading-tight focus:outline-none md:text-5xl"
                  >
                    {title}
                  </h2>
                  <Component />
                </motion.div>
              </AnimatePresence>

              {formError ? (
                <p role="alert" className="mt-8 rounded-xl border border-danger/40 px-4 py-3 text-sm text-danger">
                  {formError}
                </p>
              ) : null}

              <div className="mt-12 flex items-center justify-between">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    disabled={submitting}
                    className="text-sm tracking-[0.08em] text-muted transition-colors duration-500 hover:text-ink disabled:opacity-40"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-w-48 items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 text-sm tracking-[0.08em] text-space transition-colors duration-500 hover:bg-sunrise disabled:cursor-wait disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <span
                        aria-hidden
                        className="size-4 animate-spin rounded-full border-2 border-space/30 border-t-space"
                      />
                      Sending…
                    </>
                  ) : step === LAST_STEP ? (
                    'Confirm reservation'
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            </form>
          </FormProvider>
        )}
      </div>
    </div>
  )
}
