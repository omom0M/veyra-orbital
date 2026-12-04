import { useState } from 'react'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { FAQ_ITEMS } from './content'

type FaqItemProps = {
  index: number
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}

function FaqItem({ index, question, answer, open, onToggle }: FaqItemProps) {
  const buttonId = `faq-question-${index}`
  const panelId = `faq-answer-${index}`

  return (
    <div className="border-b border-ink/10">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-7 text-left font-display text-2xl transition-colors duration-500 hover:text-sunrise md:text-3xl"
        >
          {question}
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
            <span
              className={`absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-500 ease-(--ease-out-expo) ${
                open ? 'scale-y-0' : ''
              }`}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo) ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl pb-7 leading-relaxed text-muted">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid w-full max-w-[1600px] gap-16 px-6 py-32 md:px-12 md:py-48 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24"
    >
      <SectionHeader
        id="faq-title"
        eyebrow="Questions"
        title="Everything you might want to know."
        body="Can't find your answer? Reserve a seat and our team will write to you personally."
      />

      <Reveal className="border-t border-ink/10">
        {FAQ_ITEMS.map((item, index) => (
          <FaqItem
            key={item.question}
            index={index}
            question={item.question}
            answer={item.answer}
            open={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </Reveal>
    </section>
  )
}
