import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  eyebrow?: string
  title: string
  children: ReactNode
}

export const Section = ({ id, eyebrow, title, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-24">
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {eyebrow && <p className="mb-3 text-sm font-medium tracking-wide text-accent uppercase">{eyebrow}</p>}
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
)
