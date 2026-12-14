import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  labelledBy: string
  children: ReactNode
  className?: string
}

export const Section = ({ id, labelledBy, children, className = '' }: SectionProps) => (
  <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-28 ${className}`}>
    <div className="mx-auto max-w-6xl px-4 sm:px-8">{children}</div>
  </section>
)
